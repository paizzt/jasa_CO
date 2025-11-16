# Di dalam file: users/urls.py

from django.urls import path

# --- IMPORT DARI 'views.py' ANDA, BUKAN DARI 'simplejwt' ---
from .views import RegisterView, MyTokenObtainPairView 
from rest_framework_simplejwt.views import TokenRefreshView 

urlpatterns = [
    path('register/', RegisterView.as_view(), name='auth-register'),
    
    # --- PASTIKAN 'login/' MENGGUNAKAN 'MyTokenObtainPairView' ---
    path('login/', MyTokenObtainPairView.as_view(), name='auth-login'),
    
    path('login/refresh/', TokenRefreshView.as_view(), name='auth-refresh'),
]