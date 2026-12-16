from django.shortcuts import render, redirect, get_object_or_404
from django.db import transaction
from .models import Product, Order, OrderItem
from rest_framework.decorators import api_view
from .serializer import PrdSerializer
from rest_framework.response import Response
from rest_framework.status import HTTP_200_OK,\
HTTP_201_CREATED,HTTP_400_BAD_REQUEST
from rest_framework.pagination import PageNumberPagination
def home(request):

    query = request.GET.get('q')

    if query:
        products = Product.objects.filter(name__icontains=query)
    else:
        products = Product.objects.all()

    return render(request, 'products/home.html', {
        'products': products
    })
def add_product(request):

    if request.method == "POST":

        name = request.POST.get('name')
        price = request.POST.get('price')
        description = request.POST.get('description')
        stock = request.POST.get('stock')
        image = request.FILES.get('image')

        Product.objects.create(
            name=name,
            price=price,
            description=description,
            stock=stock,
            image=image
        )

        return redirect('home')

    return render(request, 'products/add_product.html')

def update_product(request, id):

    product = Product.objects.get(id=id)

    if request.method == 'POST':

        product.name = request.POST.get('name')
        product.price = request.POST.get('price')
        product.description = request.POST.get('description')
        product.stock = request.POST.get('stock')

        product.save()

        return redirect('home')

    return render(request, 'products/update_product.html', {
        'product': product
    })
def delete_product(request, id):

    product = Product.objects.get(id=id)

    if request.method == 'POST':
        product.delete()
        return redirect('home')

    return render(request, 'products/delete_product.html', {
        'product': product
    })
def product_detail(request, id):
    product = get_object_or_404(Product, id=id)

    return render(request, 'products/product_detail.html', {
        'product': product
    })
def add_to_cart(request, id):

    product = get_object_or_404(Product, id=id)

    cart = request.session.get('cart', {})

    product_id = str(id)

    if product_id in cart:
        cart[product_id] += 1
    else:
        cart[product_id] = 1

    request.session['cart'] = cart

    return redirect('home')
def cart_view(request):

    cart = request.session.get('cart', {})

    cart_items = []
    total = 0

    for product_id, quantity in cart.items():

        product = get_object_or_404(Product, id=product_id)

        item_total = product.price * quantity

        cart_items.append({
            'product': product,
            'quantity': quantity,
            'item_total': item_total
        })

        total += item_total

    return render(request, 'products/cart.html', {
        'cart_items': cart_items,
        'total': total
    })
def update_cart(request, id):

    cart = request.session.get('cart', {})

    product_id = str(id)

    if product_id in cart:

        quantity = int(request.POST.get('quantity', 1))

        if quantity > 0:
            cart[product_id] = quantity
        else:
            del cart[product_id]

    request.session['cart'] = cart

    return redirect('cart')
def remove_from_cart(request, id):

    cart = request.session.get('cart', {})

    product_id = str(id)

    if product_id in cart:
        del cart[product_id]

    request.session['cart'] = cart

    return redirect('cart')




def checkout(request):

    cart = request.session.get('cart', {})

    if not cart:
        return redirect('home')

    cart_items = []
    total = 0

    for product_id, quantity in cart.items():

        product = get_object_or_404(Product, id=product_id)

        if quantity > product.stock:
            return render(request, 'products/checkout.html', {
                'error': f'Only {product.stock} units of {product.name} are available.',
                'cart_items': cart_items,
                'total': total
            })

        item_total = product.price * quantity

        cart_items.append({
            'product': product,
            'quantity': quantity,
            'item_total': item_total
        })

        total += item_total

    if request.method == 'POST':

        customer_name = request.POST.get('customer_name')
        mobile = request.POST.get('mobile')
        email = request.POST.get('email')
        address = request.POST.get('address')

        with transaction.atomic():

            order = Order.objects.create(
                customer_name=customer_name,
                mobile=mobile,
                email=email,
                address=address,
                total_amount=total
            )

            for item in cart_items:

                OrderItem.objects.create(
                    order=order,
                    product=item['product'],
                    quantity=item['quantity'],
                    price=item['product'].price
                )

        request.session['cart'] = {}

        return render(request, 'products/order_success.html', {
            'order': order
        })

    return render(request, 'products/checkout.html', {
        'cart_items': cart_items,
        'total': total
    })
@api_view(['GET','POST'])
def getproducts(request):
    if request.method=='GET':
        paginator = PageNumberPagination()
        paginator.page_size=2
        prds=Product.objects.all()
        pages=paginator.paginate_queryset(prds,request)
        #serialization
        s_obj=PrdSerializer(prds,many=True)
        return paginator.get_paginated_response(s_obj.data)
    if request.method == 'POST':
        s_obj = PrdSerializer(data = request.data)
        if s_obj.is_valid() == True:
            s_obj.save()
            return Response(status=HTTP_201_CREATED)
        else:
            return Response(s_obj.errors,status=HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT'])
def modifyproduct(request, pk):

    prd = Product.objects.get(id=pk)

    if request.method == 'GET':
        s_obj = PrdSerializer(prd)
        return Response(s_obj.data, status=HTTP_200_OK)
    if request.method == 'PUT':
        prd = Product.objects.get(id=pk)
        s_obj = PrdSerializer(prd,data=request.data,partial=True)
        if s_obj.is_valid() == True:
            s_obj.save()
            return Response(status=HTTP_200_OK)
        else:
            return Response(s_obj.errors,status=HTTP_400_BAD_REQUEST)











