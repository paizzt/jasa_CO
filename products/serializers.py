# Di dalam file: products/serializers.py

from rest_framework import serializers
# Pastikan Anda mengimpor SEMUA model ini
from .models import Product, Category, ProductLink 

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

# --- BUAT ATAU UPDATE SERIALIZER INI ---
class ProductLinkSerializer(serializers.ModelSerializer):
    """
    Serializer ini khusus untuk menampilkan data link perbandingan.
    """
    class Meta:
        model = ProductLink
        # Tentukan field apa saja yang ingin Anda tampilkan di API
        fields = ['id', 'marketplace', 'scraped_price', 'last_updated', 'url']

# --- UPDATE PRODUCTSERIALIZER ANDA ---
class ProductSerializer(serializers.ModelSerializer):
    """
    Serializer ini untuk menampilkan detail produk.
    """
    # Beri tahu Django untuk menyertakan 'links'
    # 'links' adalah 'related_name' yang kita set di model ProductLink
    links = ProductLinkSerializer(many=True, read_only=True)
    
    # Anda juga bisa menampilkan nama kategori, bukan cuma ID
    category = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = Product
        # TAMBAHKAN 'links' ke dalam daftar fields
        fields = [
            'id', 
            'name', 
            'category', 
            'description', 
            'base_price', 
            'image_url', 
            'links' # <-- INI YANG PALING PENTING
        ]