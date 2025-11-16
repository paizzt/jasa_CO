# Di dalam file: reports/serializers.py

from rest_framework import serializers
from users.models import CustomUser # Kita perlu model User

class TimCOPerformanceSerializer(serializers.ModelSerializer):
    """
    Serializer untuk menampilkan performa Tim Jasa Checkout.
    """
    # Kita akan tambahkan 2 field 'custom' ini dari view
    total_orders_completed = serializers.IntegerField(read_only=True)
    total_profit_earned = serializers.DecimalField(max_digits=12, decimal_places=2, read_only=True)

    class Meta:
        model = CustomUser
        fields = ['id', 'email', 'nama_lengkap', 'total_orders_completed', 'total_profit_earned']