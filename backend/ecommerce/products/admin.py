from django.contrib import admin
from .models import Product, ProductImage, ProductVariant


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


class ProductVariantInline(admin.TabularInline):
    model = ProductVariant
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "sku",
        "category",
        "price",
        "stock_quantity",
        "is_active",
        "is_featured",
    )

    list_filter = (
        "category",
        "is_active",
        "is_featured",
        "brand",
    )

    search_fields = (
        "name",
        "sku",
        "brand",
        "description",
    )

    prepopulated_fields = {
        "slug": ("name",),
    }

    inlines = [
        ProductImageInline,
        ProductVariantInline,
    ]

    ordering = ("-created_at",)


@admin.register(ProductVariant)
class ProductVariantAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "product",
        "sku",
        "price",
        "stock_quantity",
        "is_active",
    )

    list_filter = ("is_active",)

    search_fields = (
        "name",
        "sku",
        "product__name",
    )


@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):

    list_display = (
        "product",
        "alt_text",
        "is_primary",
        "sort_order",
    )

    list_filter = ("is_primary",)

    search_fields = ("product__name", "alt_text")