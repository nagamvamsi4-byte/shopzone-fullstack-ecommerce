from rest_framework import serializers
from .models import Product
from rest_framework.exceptions import ValidationError

class PrdSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'
    def validate(self, validated_data):
        price = validated_data['price']
        if price<=0:
            raise ValidationError('Negitive price is not acceptable')
        return validate_data
