
from django.contrib.auth import get_user_model
from rest_framework import serializers


User = get_user_model()


# =====================================
# USER REGISTRATION SERIALIZER
# =====================================
class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8,
        style={"input_type": "password"}
    )

    password_confirm = serializers.CharField(
        write_only=True,
        style={"input_type": "password"}
    )

    class Meta:
        model = User

        fields = [
            "id",
            "email",
            "first_name",
            "last_name",
            "phone_number",
            "password",
            "password_confirm",
        ]

    def validate_email(self, value):
        email = User.objects.normalize_email(value).lower()

        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return email

    def validate(self, attrs):
        if attrs["password"] != attrs["password_confirm"]:
            raise serializers.ValidationError({
                "password_confirm": "Passwords do not match."
            })

        return attrs

    def create(self, validated_data):
        validated_data.pop("password_confirm")

        password = validated_data.pop("password")

        user = User.objects.create_user(
            password=password,
            role=User.Role.CUSTOMER,
            is_staff=False,
            is_superuser=False,
            **validated_data
        )

        return user


# =====================================
# USER PROFILE SERIALIZER
# =====================================

class UserProfileSerializer(serializers.ModelSerializer):

    profile_photo_url = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "email",
            "first_name",
            "last_name",
            "phone_number",
            "profile_photo",
            "profile_photo_url",
            "role",
            "date_joined",
        ]

        read_only_fields = [
            "id",
            "email",
            "role",
            "date_joined",
            "profile_photo_url",
        ]

    def get_profile_photo_url(self, obj):
        request = self.context.get("request")

        if obj.profile_photo:
            photo_url = obj.profile_photo.url

            if request:
                return request.build_absolute_uri(photo_url)

            return photo_url

        return None
