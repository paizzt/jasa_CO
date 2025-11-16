# users/permissions.py
from rest_framework import permissions

class IsAdminUser(permissions.BasePermission):
    """
    Memeriksa apakah pengguna adalah Admin berdasarkan atribut 'role'.
    Implementasi sederhana yang mengizinkan akses hanya jika user sudah diautentikasi
    dan memiliki role 'ADMIN'.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and getattr(request.user, 'role', None) == 'ADMIN')
    

# --- TAMBAHKAN CLASS BARU INI ---
class IsAdminOrReadOnly(permissions.BasePermission):
    """
    Mengizinkan akses 'read-only' (melihat) untuk siapa saja,
    tetapi akses 'write' (menulis/mengubah) hanya untuk Admin.
    """
    def has_permission(self, request, view):
        # Izinkan request 'SAFE_METHODS' (GET, HEAD, OPTIONS) untuk semua orang
        if request.method in permissions.SAFE_METHODS:
            return True
        # Untuk metode lain (POST, PUT, DELETE),
        # periksa apakah user-nya adalah Admin
        return request.user and request.user.is_authenticated and request.user.role == 'ADMIN'