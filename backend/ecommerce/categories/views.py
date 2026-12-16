from rest_framework import generics, filters
from rest_framework.permissions import AllowAny

from .models import Category
from .serializers import CategorySerializer


class CategoryListView(generics.ListAPIView):

    serializer_class = CategorySerializer
    permission_classes = [AllowAny]

    filter_backends = [
        filters.SearchFilter,
        filters.OrderingFilter,
    ]

    search_fields = [
        "name",
        "description",
    ]

    ordering_fields = [
        "name",
        "created_at",
    ]

    ordering = ["name"]

    def get_queryset(self):
        return Category.objects.filter(
            is_active=True
        ).select_related("parent")


class CategoryDetailView(generics.RetrieveAPIView):

    serializer_class = CategorySerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        return Category.objects.filter(
            is_active=True
        ).select_related("parent")