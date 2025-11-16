# Di dalam file: users/admin.py

from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser

class CustomUserAdmin(UserAdmin):
    model = CustomUser
    
    # Kolom yang tampil di list user
    list_display = ('email', 'nama_lengkap', 'role', 'is_staff')
    # Filter di sidebar
    list_filter = ('role', 'is_staff', 'is_active')
    # Pencarian
    search_fields = ('email', 'nama_lengkap')
    # Urutan default
    ordering = ('email',)

    # --- BAGIAN YANG DIPERBAIKI ---

    # Form untuk HALAMAN EDIT (CHANGE)
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Personal info', {'fields': ('nama_lengkap',)}),
        ('Permissions', {'fields': ('is_active', 'is_staff', 'is_superuser', 'role', 'groups', 'user_permissions')}),
        # 'date_joined' DIHAPUS DARI SINI
        ('Important dates', {'fields': ('last_login',)}), 
    )

    # Form untuk HALAMAN TAMBAH (ADD)
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'password', 'password2', 'nama_lengkap', 'role'),
        }),
    )
    # ----------------------------------

admin.site.register(CustomUser, CustomUserAdmin)