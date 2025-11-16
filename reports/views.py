from django.shortcuts import render

# Di dalam file: reports/views.py

from rest_framework import views, response, permissions
from .serializers import TimCOPerformanceSerializer
from users.models import CustomUser
from orders.models import Order
from users.permissions import IsAdminUser # Kita pakai permission Admin
from django.db.models import Sum, Count, Q # Untuk menghitung (SUM) dan (COUNT)

class DashboardSummaryView(views.APIView):
    """
    API untuk Admin melihat rangkuman data dashboard.
    """
    permission_classes = [IsAdminUser] # HANYA ADMIN

    def get(self, request):
        # Hitung total order yang COMPLETED
        total_orders = Order.objects.filter(status='COMPLETED').count()

        # Hitung total order Jasa CO yang COMPLETED
        total_jasa_co_orders = Order.objects.filter(
            checkout_type='JASA_CO', 
            status='COMPLETED'
        ).count()

        # Hitung total profit (gaji) yang dibagikan ke semua Tim CO
        total_profit = Order.objects.filter(
            status='COMPLETED', 
            profit_tim_co__isnull=False
        ).aggregate(total=Sum('profit_tim_co'))['total'] or 0.00

        # Hitung total user 'PEMBELI'
        total_pembeli = CustomUser.objects.filter(role='PEMBELI').count()

        # Kirim data sebagai JSON
        summary_data = {
            'total_orders_completed': total_orders,
            'total_jasa_co_orders_completed': total_jasa_co_orders,
            'total_profit_paid_to_tim_co': total_profit,
            'total_pembeli_users': total_pembeli,
        }
        return response.Response(summary_data)

class TimCOPerformanceView(views.APIView):
    """
    API untuk Admin melihat list performa semua Tim CO.
    """
    permission_classes = [IsAdminUser] # HANYA ADMIN

    def get(self, request):
        # Ambil semua user yang rolenya 'JASA_CHECKOUT'
        tim_co_users = CustomUser.objects.filter(role='JASA_CHECKOUT')

        # Gunakan 'annotate' untuk "menempelkan" data kalkulasi ke setiap user
        tim_co_performance = tim_co_users.annotate(
            # 1. Hitung total order yang 'COMPLETED'
            total_orders_completed=Count(
                'orders_as_jasa_co', 
                filter=Q(orders_as_jasa_co__status='COMPLETED')
            ),
            # 2. Jumlahkan total profit dari order yg 'COMPLETED'
            total_profit_earned=Sum(
                'orders_as_jasa_co__profit_tim_co',
                filter=Q(orders_as_jasa_co__status='COMPLETED')
            )
        )

        # Ganti nilai 'None' (jika user belum dapat order) menjadi 0
        for tim in tim_co_performance:
            if tim.total_profit_earned is None:
                tim.total_profit_earned = 0.00

        # Masukkan hasilnya ke serializer
        serializer = TimCOPerformanceSerializer(tim_co_performance, many=True)
        return response.Response(serializer.data)