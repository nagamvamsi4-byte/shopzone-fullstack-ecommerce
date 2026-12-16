from django.conf import settings
from django.db import models


class Recommendation(models.Model):

    class RecommendationType(models.TextChoices):
        PERSONALIZED = "PERSONALIZED", "Personalized"
        RELATED = "RELATED", "Related Products"
        TRENDING = "TRENDING", "Trending"
        FREQUENTLY_BOUGHT = "FREQUENTLY_BOUGHT", "Frequently Bought Together"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="recommendations",
        blank=True,
        null=True
    )

    product = models.ForeignKey(
        "products.Product",
        on_delete=models.CASCADE,
        related_name="recommendations"
    )

    recommendation_type = models.CharField(
        max_length=30,
        choices=RecommendationType.choices
    )

    score = models.DecimalField(
        max_digits=8,
        decimal_places=5,
        default=0
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-score"]
        indexes = [
            models.Index(fields=["user", "recommendation_type"]),
        ]

    def __str__(self):
        return f"{self.product.name} - {self.recommendation_type}"


class SearchHistory(models.Model):

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="search_history",
        blank=True,
        null=True
    )

    search_query = models.CharField(max_length=255)

    results_count = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.search_query


class ShoppingAssistantConversation(models.Model):

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="shopping_conversations",
        blank=True,
        null=True
    )

    session_id = models.CharField(max_length=100, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Shopping conversation {self.id}"


class ShoppingAssistantMessage(models.Model):

    class MessageRole(models.TextChoices):
        USER = "USER", "User"
        ASSISTANT = "ASSISTANT", "Assistant"
        SYSTEM = "SYSTEM", "System"

    conversation = models.ForeignKey(
        ShoppingAssistantConversation,
        on_delete=models.CASCADE,
        related_name="messages"
    )

    role = models.CharField(
        max_length=10,
        choices=MessageRole.choices
    )

    content = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]

    def __str__(self):
        return f"{self.role}: {self.content[:50]}"