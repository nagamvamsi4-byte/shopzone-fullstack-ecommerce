from rest_framework import generics, filters
from rest_framework.permissions import AllowAny

from .models import Product
from .serializers import ProductSerializer


class ProductListView(generics.ListAPIView):

    serializer_class = ProductSerializer
    permission_classes = [AllowAny]

    filter_backends = [
        filters.SearchFilter,
        filters.OrderingFilter,
    ]

    search_fields = [
        "name",
        "brand",
        "description",
        "category__name",
    ]

    ordering_fields = [
        "price",
        "created_at",
        "name",
    ]

    ordering = ["-created_at"]

    def get_queryset(self):
        return Product.objects.filter(
            is_active=True
        ).select_related(
            "category"
        ).prefetch_related(
            "images",
            "variants"
        )


class ProductDetailView(generics.RetrieveAPIView):

    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        return Product.objects.filter(
            is_active=True
        ).select_related(
            "category"
        ).prefetch_related(
            "images",
            "variants"
        )
