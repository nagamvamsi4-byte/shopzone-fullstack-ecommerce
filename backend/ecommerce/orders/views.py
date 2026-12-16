
from decimal import Decimal

from django.db import transaction
from django.shortcuts import get_object_or_404

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Order, OrderItem
from .serializers import OrderSerializer

from cart.models import Cart, CartItem
from products.models import Product, ProductVariant


class OrderListView(generics.ListAPIView):

    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(
            user=self.request.user
        ).prefetch_related("items")


class OrderDetailView(generics.RetrieveAPIView):

    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(
            user=self.request.user
        ).prefetch_related("items")


class CheckoutView(APIView):

    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):

        payment_method = request.data.get("payment_method")
        shipping_address = request.data.get("shipping_address")
        billing_address = request.data.get(
            "billing_address",
            shipping_address
        )
        notes = request.data.get("notes", "")

        valid_methods = [
            choice[0]
            for choice in Order.PaymentMethod.choices
        ]

        if payment_method not in valid_methods:
            return Response(
                {"error": "Invalid payment method."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not isinstance(shipping_address, dict) or not shipping_address:
            return Response(
                {"error": "A valid shipping address is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not isinstance(billing_address, dict) or not billing_address:
            return Response(
                {"error": "A valid billing address is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        cart = get_object_or_404(
            Cart.objects.select_for_update(),
            user=request.user
        )

        cart_items = list(
            CartItem.objects.select_for_update()
            .filter(cart=cart)
            .select_related("product", "variant")
        )

        if not cart_items:
            return Response(
                {"error": "Your cart is empty."},
                status=status.HTTP_400_BAD_REQUEST
            )

        validated_items = []
        subtotal = Decimal("0.00")

        for cart_item in cart_items:

            product = Product.objects.select_for_update().get(
                id=cart_item.product_id
            )

            if not product.is_active:
                return Response(
                    {"error": f"{product.name} is unavailable."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if cart_item.variant_id:

                variant = ProductVariant.objects.select_for_update().get(
                    id=cart_item.variant_id
                )

                if not variant.is_active or variant.product_id != product.id:
                    return Response(
                        {"error": "A selected product variant is unavailable."},
                        status=status.HTTP_400_BAD_REQUEST
                    )

                available_stock = variant.stock_quantity

                unit_price = (
                    variant.price
                    if variant.price is not None
                    else product.price
                )

                sku = variant.sku

            else:

                variant = None
                available_stock = product.stock_quantity
                unit_price = product.price
                sku = product.sku

            if cart_item.quantity > available_stock:
                return Response(
                    {
                        "error": (
                            f"Insufficient stock for {product.name}. "
                            f"Available: {available_stock}."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            item_total = unit_price * cart_item.quantity
            subtotal += item_total

            validated_items.append({
                "cart_item": cart_item,
                "product": product,
                "variant": variant,
                "quantity": cart_item.quantity,
                "unit_price": unit_price,
                "sku": sku,
                "total_price": item_total,
            })

        # Initial checkout calculation.
        # Shipping, taxes and discounts will be integrated later.
        shipping_charge = Decimal("0.00")
        tax_amount = Decimal("0.00")
        discount_amount = Decimal("0.00")

        total_amount = (
            subtotal
            + shipping_charge
            + tax_amount
            - discount_amount
        )

        order = Order.objects.create(
            user=request.user,
            payment_method=payment_method,
            payment_status=Order.PaymentStatus.PENDING,
            status=Order.Status.PENDING,
            subtotal=subtotal,
            shipping_charge=shipping_charge,
            tax_amount=tax_amount,
            discount_amount=discount_amount,
            total_amount=total_amount,
            shipping_address=shipping_address,
            billing_address=billing_address,
            notes=notes,
        )

        for item in validated_items:

            OrderItem.objects.create(
                order=order,
                product=item["product"],
                variant=item["variant"],
                product_name=item["product"].name,
                sku=item["sku"],
                quantity=item["quantity"],
                unit_price=item["unit_price"],
                total_price=item["total_price"],
            )

            if item["variant"]:
                item["variant"].stock_quantity -= item["quantity"]
                item["variant"].save(
                    update_fields=["stock_quantity"]
                )
            else:
                item["product"].stock_quantity -= item["quantity"]
                item["product"].save(
                    update_fields=["stock_quantity", "updated_at"]
                )

        cart.items.all().delete()

        serializer = OrderSerializer(order)

        return Response(
            {
                "message": "Order created successfully.",
                "order": serializer.data,
            },
            status=status.HTTP_201_CREATED
        )
