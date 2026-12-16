
from rest_framework import serializers

from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):

    product_image = serializers.SerializerMethodField()

    class Meta:
        model = OrderItem

        fields = [
            "id",
            "product",
            "variant",
            "product_name",
            "product_image",
            "sku",
            "quantity",
            "unit_price",
            "total_price",
            "created_at",
        ]

        read_only_fields = fields

    def get_product_image(self, obj):
        request = self.context.get("request")

        product_image = (
            obj.product.images
            .filter(is_primary=True)
            .first()
            or obj.product.images.first()
        )

        if not product_image or not product_image.image:
            return None

        image_url = product_image.image.url

        if request:
            return request.build_absolute_uri(image_url)

        return image_url


class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Order

        fields = [
            "id",
            "order_number",
            "status",
            "payment_status",
            "payment_method",
            "subtotal",
            "shipping_charge",
            "tax_amount",
            "discount_amount",
            "total_amount",
            "shipping_address",
            "billing_address",
            "tracking_number",
            "notes",
            "items",
            "created_at",
            "updated_at",
        ]

        read_only_fields = fields
