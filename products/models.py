from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True, help_text="Teks unik untuk URL, misal: makanan-ringan")

    def __str__(self):
        return self.name

class Product(models.Model):
    category = models.ForeignKey(Category, related_name='products', on_delete=models.SET_NULL, null=True)
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    # Ini adalah harga dasar SEBELUM dibandingkan
    base_price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00) 
    image_url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
class ProductLink(models.Model):
    MARKETPLACE_CHOICES = [
        ('TOKOPEDIA', 'Tokopedia'),
        ('SHOPEE', 'Shopee'),
        ('LAZADA', 'Lazada'),
        ('LAINNYA', 'Lainnya'),
    ]

    # Relasi ke produk utamanya
    product = models.ForeignKey(Product, related_name='links', on_delete=models.CASCADE)

    # Nama marketplace
    marketplace = models.CharField(max_length=20, choices=MARKETPLACE_CHOICES)

    # URL produk di marketplace tsb
    url = models.URLField(max_length=1024)

    # Di sini kita simpan harga hasil scrape
    scraped_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)

    # Kapan terakhir kali harga ini di-update
    last_updated = models.DateTimeField(auto_now=True)

    class Meta:
        # Pastikan tidak ada URL duplikat untuk produk yang sama
        unique_together = ('product', 'url')

    def __str__(self):
        return f"{self.product.name} - {self.marketplace}"