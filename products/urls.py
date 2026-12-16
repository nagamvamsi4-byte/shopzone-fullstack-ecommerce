from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('product/',views.add_product,name='add_product'),
    path('product/<int:id>/edit/', views.update_product, name='update_product'),
    path('product/<int:id>/delete/', views.delete_product, name='delete_product'),
    path('product/<int:id>/', views.product_detail, name='product_detail'),
    path('cart/', views.cart_view, name='cart'),
    path('cart/add/<int:id>/', views.add_to_cart, name='add_to_cart'),
    path('cart/update/<int:id>/', views.update_cart, name='update_cart'),
    path('cart/remove/<int:id>/', views.remove_from_cart, name='remove_from_cart'),
    path('checkout/', views.checkout, name='checkout'),
    path('api/products/', views.getproducts, name='getproducts'),
    path('api/products/<int:pk>/', views.modifyproduct, name='modifyproduct'),
]