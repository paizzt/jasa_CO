# orders/serializers.py
from rest_framework import serializers
from .models import Order, OrderItem
from products.models import Product

# Serializer ini HANYA untuk MENERIMA data saat checkout
class OrderItemCreateSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)

class OrderCreateSerializer(serializers.ModelSerializer):
    items = OrderItemCreateSerializer(many=True, write_only=True)

    class Meta:
        model = Order
        fields = ['checkout_type', 'items'] # Hanya 2 field ini yg di-input user

    def create(self, validated_data):
        # Ambil data 'items' dari data yg divalidasi
        items_data = validated_data.pop('items')
        # Dapatkan 'buyer' dari request (ini akan kita atur di 'view')
        buyer = self.context['request'].user

        # Buat Order utamanya
        order = Order.objects.create(buyer=buyer, **validated_data)

        total_price = 0
        for item_data in items_data:
            product = Product.objects.get(id=item_data['product_id'])
            price = product.base_price # Ambil harga dasar dari produk

            # Buat OrderItem
            OrderItem.objects.create(
                order=order,
                product=product,
                quantity=item_data['quantity'],
                price_at_checkout=price
            )
            # Akumulasi total harga
            total_price += (price * item_data['quantity'])

        # Simpan total harga ke order
        order.total_order_price = total_price

        # Jika 'checkout sendiri', statusnya bisa langsung 'selesai' (tergantung logika Anda)
        if order.checkout_type == 'SELF':
            order.status = 'COMPLETED' 
        # Jika 'jasa co', statusnya 'PENDING' (sudah default)

        order.save()
        return order
class OrderItemSerializer(serializers.ModelSerializer):
    """ Serializer untuk menampilkan detail item dalam order. """
    product_name = serializers.CharField(source='product.name', read_only=True)

    class Meta:
        model = OrderItem
        fields = ['product_name', 'quantity', 'price_at_checkout']

class OrderListSerializer(serializers.ModelSerializer):
    """ Serializer untuk menampilkan DAFTAR order (untuk Tim CO). """
    items = OrderItemSerializer(many=True, read_only=True)
    buyer_email = serializers.EmailField(source='buyer.email', read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'buyer_email', 'status', 'total_order_price', 'created_at', 'items']

class OrderUpdateSerializer(serializers.ModelSerializer):
    """ Serializer untuk Tim CO MENG-UPDATE order. """
    class Meta:
        model = Order
        # Field ini yang akan diisi oleh Tim CO
        fields = ['actual_checkout_price'] 

    def update(self, instance, validated_data):
        # Ambil harga asli yang diinput Tim CO
        actual_price = validated_data.get('actual_checkout_price')

        # Hitung profit secara otomatis
        # (Sesuai rumus Anda: harga bayar user - harga asli tim co)
        profit = instance.total_order_price - actual_price

        # Simpan data baru
        instance.actual_checkout_price = actual_price
        instance.profit_tim_co = profit
        instance.status = 'COMPLETED' # Otomatis set jadi 'COMPLETED'

        instance.save()
        return instance