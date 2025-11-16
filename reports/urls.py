# Di dalam file: reports/urls.py

from django.urls import path
from .views import DashboardSummaryView, TimCOPerformanceView

urlpatterns = [
    # URL untuk rangkuman: /api/reports/summary/
    path('summary/', DashboardSummaryView.as_view(), name='report-summary'),

    # URL untuk list tim co: /api/reports/tim-co-performance/
    path('tim-co-performance/', TimCOPerformanceView.as_view(), name='report-tim-co'),
]