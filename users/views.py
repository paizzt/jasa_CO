# Di dalam file: users/views.py

from rest_framework import generics, permissions
# --- IMPORT KEDUA SERIALIZER ---
from .serializers import RegisterSerializer, MyTokenObtainPairSerializer 
from .models import CustomUser
# --- IMPORT VIEW BAWAAN ---
from rest_framework_simplejwt.views import TokenObtainPairView

# View untuk Registrasi
class RegisterView(generics.CreateAPIView):
    queryset = CustomUser.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = RegisterSerializer


# --- View untuk LOGIN KUSTOM ---
class MyTokenObtainPairView(TokenObtainPairView):
    """
    Mengganti view login standar agar menggunakan
    serializer kustom kita (yang ada 'role' nya).
    """
    serializer_class = MyTokenObtainPairSerializer