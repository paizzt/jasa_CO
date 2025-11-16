# Di dalam file: orders/urls.py
from django.urls import path
# --- IMPORT VIEWS BARU ---
from .views import (
    OrderCreateView, 
    AvailableOrderListView, 
    TakeOrderView, 
    CompleteOrderView,
    AssignedOrderListView
    
)

urlpatterns = [
    # URL untuk Pembeli
    path('checkout/', OrderCreateView.as_view(), name='order-create'),
    
    # URL untuk Tim Jasa CO
    path('jasa-co/available/', AvailableOrderListView.as_view(), name='jasa-co-available'),
    path('jasa-co/assigned/', AssignedOrderListView.as_view(), name='jasa-co-assigned'),
    path('jasa-co/<int:pk>/take/', TakeOrderView.as_view(), name='jasa-co-take'),
    path('jasa-co/<int:pk>/complete/', CompleteOrderView.as_view(), name='jasa-co-complete'),
]