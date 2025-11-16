from django.shortcuts import render

# orders/views.py
from rest_framework import generics, permissions, views, response, status
from .models import Order
from .serializers import OrderCreateSerializer, OrderListSerializer, OrderUpdateSerializer
from users.permissions import IsAdminUser # Kita perlu ini

# Permission custom: Hanya 'PEMBELI' yang boleh
class IsPembeliUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.role == 'PEMBELI'
    
class IsJasaCheckoutUser(permissions.BasePermission):
    """
    Hanya memperbolehkan akses ke user dengan role 'JASA_CHECKOUT'.
    """
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.role == 'JASA_CHECKOUT'
# View untuk MEMBUAT Order
class OrderCreateView(generics.CreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderCreateSerializer
    permission_classes = [IsPembeliUser] # Hanya PEMBELI yg bisa checkout

    def get_serializer_context(self):
        # Kirim 'request' ke serializer agar bisa dapat 'request.user'
        return {'request': self.request}

class AvailableOrderListView(generics.ListAPIView):
    """
    API untuk Tim CO melihat semua order yang 'PENDING'
    """
    serializer_class = OrderListSerializer
    permission_classes = [IsJasaCheckoutUser] # Hanya Tim CO

    def get_queryset(self):
        # Ambil order yg tipenya JASA_CO dan statusnya PENDING
        return Order.objects.filter(
            checkout_type='JASA_CO',
            status='PENDING'
        )

class TakeOrderView(views.APIView):
    """
    API untuk Tim CO "mengambil" order.
    """
    permission_classes = [IsJasaCheckoutUser] # Hanya Tim CO

    def post(self, request, pk):
        try:
            # Ambil order berdasarkan ID (pk)
            order = Order.objects.get(pk=pk, status='PENDING', checkout_type='JASA_CO')
        except Order.DoesNotExist:
            return response.Response(
                {'error': 'Order tidak ditemukan atau sudah diambil.'}, 
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Set 'assigned_to' ke user Tim CO yang sedang login
        order.assigned_to = request.user
        order.status = 'ASSIGNED' # Ubah statusnya
        order.save()
        
        # Tampilkan data order yang sudah di-assign
        serializer = OrderListSerializer(order)
        return response.Response(serializer.data, status=status.HTTP_200_OK)

class CompleteOrderView(generics.UpdateAPIView):
    """
    API untuk Tim CO "menyelesaikan" order dan mencatat profit.
    """
    serializer_class = OrderUpdateSerializer
    permission_classes = [IsJasaCheckoutUser] # Hanya Tim CO
    
    def get_queryset(self):
        # Tim CO hanya bisa meng-update order yang DI-ASSIGN ke dia
        # dan statusnya 'ASSIGNED'
        return Order.objects.filter(
            assigned_to=self.request.user,
            status='ASSIGNED'
        )
    # Method 'update' dari serializer akan otomatis menghitung profit
class AssignedOrderListView(generics.ListAPIView):
    """
    API untuk Tim CO melihat order yang di-assign ke DIA.
    """
    serializer_class = OrderListSerializer
    permission_classes = [IsJasaCheckoutUser] # Hanya Tim CO

    def get_queryset(self):
        # Ambil order yang statusnya 'ASSIGNED'
        # DAN assigned_to nya adalah user yang sedang login
        return Order.objects.filter(
            status='ASSIGNED',
            assigned_to=self.request.user
        )