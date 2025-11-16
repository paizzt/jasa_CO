# Di dalam file: products/admin.py
from django.contrib import admin
from .models import Product, Category, ProductLink

class ProductLinkInline(admin.TabularInline):
    """ Tampilkan form 'ProductLink' di dalam halaman 'Product' """
    model = ProductLink
    extra = 1 # Tampilkan 1 form kosong by default

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'base_price')
    list_filter = ('category',)
    search_fields = ('name',)
    # Tampilkan inline ProductLink di bawah
    inlines = [ProductLinkInline] 

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}

# Daftarkan ProductLink juga agar bisa diedit terpisah (opsional)
@admin.register(ProductLink)
class ProductLinkAdmin(admin.ModelAdmin):
    list_display = ('product', 'marketplace', 'scraped_price', 'last_updated')
    list_filter = ('marketplace',)