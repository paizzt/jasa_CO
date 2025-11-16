# Di dalam file: users/serializers.py

from rest_framework import serializers
from .models import CustomUser
# --- IMPORT INI ---
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

# Serializer untuk Registrasi
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})

    class Meta:
        model = CustomUser
        fields = ('email', 'password', 'nama_lengkap', 'role')
        extra_kwargs = {
            'role': {'required': True}
        }

    def validate(self, attrs):
        if attrs['role'] == 'ADMIN':
            raise serializers.ValidationError("Pendaftaran untuk role ADMIN tidak diizinkan.")
        return attrs

    def create(self, validated_data):
        user = CustomUser.objects.create_user(
            email=validated_data['email'],
            password=validated_data['password'],
            nama_lengkap=validated_data['nama_lengkap'],
            role=validated_data['role']
        )
        return user


# --- Serializer untuk LOGIN KUSTOM ---
class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        # Dapatkan token standar
        token = super().get_token(user)

        # Tambahkan data custom ke dalam payload token
        token['nama_lengkap'] = user.nama_lengkap
        token['role'] = user.role
        token['email'] = user.email

        return token