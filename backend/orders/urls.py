from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView

from .views import (
    AdminOrdersView,
    AdminOrderStatusUpdateView,
    MenuListView,
    MyCurrentOrdersView,
    OrderCreateView,
    TableAuthView,
)

urlpatterns = [
    path("table-auth/", TableAuthView.as_view(), name="table-auth"),
    path("menu/", MenuListView.as_view(), name="menu"),
    path("orders/", OrderCreateView.as_view(), name="create-order"),
    path("orders/my-current/", MyCurrentOrdersView.as_view(), name="my-orders"),
    path("admin/orders/", AdminOrdersView.as_view(), name="admin-orders"),
    path("admin/orders/<int:order_id>/status/", AdminOrderStatusUpdateView.as_view(), name="admin-order-status"),
    path("admin/token/", TokenObtainPairView.as_view(), name="admin-token"),
]
