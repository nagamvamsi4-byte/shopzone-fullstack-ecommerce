from django.contrib import admin
from .models import (
    Recommendation,
    SearchHistory,
    ShoppingAssistantConversation,
    ShoppingAssistantMessage,
)

@admin.register(Recommendation)
class RecommendationAdmin(admin.ModelAdmin):

    list_display = (
        "user",
        "product",
        "recommendation_type",
        "score",
        "created_at",
    )

    list_filter = (
        "recommendation_type",
        "created_at",
    )

    search_fields = (
        "user__email",
        "product__name",
    )

@admin.register(SearchHistory)
class SearchHistoryAdmin(admin.ModelAdmin):

    list_display = (
        "user",
        "search_query",
        "results_count",
        "created_at",
    )

    search_fields = (
        "user__email",
        "search_query",
    )

    list_filter = ("created_at",)

class ShoppingAssistantMessageInline(admin.TabularInline):
    model = ShoppingAssistantMessage
    extra = 0

@admin.register(ShoppingAssistantConversation)
class ShoppingAssistantConversationAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "user",
        "session_id",
        "created_at",
        "updated_at",
    )

    search_fields = (
        "user__email",
        "session_id",
    )

    inlines = [ShoppingAssistantMessageInline]

@admin.register(ShoppingAssistantMessage)
class ShoppingAssistantMessageAdmin(admin.ModelAdmin):

    list_display = (
        "conversation",
        "role",
        "created_at",
    )

    list_filter = (
        "role",
        "created_at",
    )