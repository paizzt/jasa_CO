# orders/models.py
from django.db import models
from django.conf import settings # Ini cara terbaik memanggil User model Anda

class Order(models.Model):
    # Definisikan pilihan-pilihan
    CHECKOUT_CHOICES = [
        ('SELF', 'Checkout Sendiri'),
        ('JASA_CO', 'Jasa Checkout Admin'),
    ]
    STATUS_CHOICES = [
        ('PENDING', 'Menunggu Tim CO'),
        ('ASSIGNED', 'Diambil Tim CO'),
        ('PROCESSING', 'Sedang Diproses'),
        ('COMPLETED', 'Selesai'),
        ('CANCELLED', 'Dibatalkan'),
    ]

    # Relasi
    buyer = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='orders_as_buyer',
        limit_choices_to={'role': 'PEMBELI'} # Pastikan hanya pembeli
    )
    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.SET_NULL, 
        related_name='orders_as_jasa_co',
        limit_choices_to={'role': 'JASA_CHECKOUT'}, # Hanya tim CO
        null=True, blank=True # Boleh kosong jika belum diambil
    )

    # Detail Order
    checkout_type = models.CharField(max_length=10, choices=CHECKOUT_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    created_at = models.DateTimeField(auto_now_add=True)

    # Bagian Keuangan (sesuai permintaan Anda)
    total_order_price = models.DecimalField(max_digits=12, decimal_places=2, default=0.00) # Harga yg dibayar user
    actual_checkout_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True) # Harga asli tim CO
    profit_tim_co = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True) # Selisih harga

    def __str__(self):
        return f"Order {self.id} by {self.buyer.email}"

class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey('products.Product', on_delete=models.SET_NULL, null=True)
    quantity = models.PositiveIntegerField(default=1)
    # Simpan harga produk saat di-checkout, untuk arsip
    price_at_checkout = models.DecimalField(max_digits=10, decimal_places=2) 

    def __str__(self):
        return f"{self.quantity} x {self.product.name}"