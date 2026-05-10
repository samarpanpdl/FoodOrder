from django.contrib.auth.models import User
from django.db import transaction
from django.utils import timezone
from datetime import timedelta
from rest_framework import status
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from .models import MenuItem, Order, OrderItem, Table, TableSession
from .permissions import IsTableCustomer
from .serializers import (
    MenuItemSerializer,
    OrderCreateSerializer,
    OrderSerializer,
    OrderStatusSerializer,
    TableAuthSerializer,
    calculate_order_total,
)


def build_tokens_for_user(user, table_id):
    refresh = RefreshToken.for_user(user)
    refresh["table_id"] = table_id
    return {"refresh": str(refresh), "access": str(refresh.access_token)}


class TableAuthView(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request):
        serializer = TableAuthSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        code = serializer.validated_data["table_code"].strip().upper()
        try:
            table = Table.objects.get(code=code, is_active=True)
        except Table.DoesNotExist:
            return Response({"detail": "Invalid or inactive table code."}, status=400)

        username = f"table_{table.id}"
        user, _ = User.objects.get_or_create(username=username, defaults={"is_active": True})
        user.set_unusable_password()
        user.save(update_fields=["password"])
        TableSession.objects.update_or_create(user=user, defaults={"table": table})

        tokens = build_tokens_for_user(user, table.id)
        return Response({"table": {"id": table.id, "name": table.name, "code": table.code}, **tokens})


class MenuListView(APIView):
    permission_classes = [IsTableCustomer]

    def get(self, request):
        items = MenuItem.objects.select_related("category").filter(is_available=True).order_by("name")
        return Response(MenuItemSerializer(items, many=True).data)


class OrderCreateView(APIView):
    permission_classes = [IsTableCustomer]

    @transaction.atomic
    def post(self, request):
        serializer = OrderCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        table = request.user.table_session.table

        latest_order = Order.objects.filter(table=table).order_by("-created_at").first()
        if latest_order and timezone.now() - latest_order.created_at < timedelta(seconds=30):
            wait_seconds = 30 - int((timezone.now() - latest_order.created_at).total_seconds())
            wait_seconds = max(wait_seconds, 1)
            return Response(
                {"detail": f"Please wait {wait_seconds} seconds before placing another order."},
                status=400,
            )

        order = Order.objects.create(table=table, placed_by=request.user.table_session)

        for row in serializer.validated_data["items"]:
            menu_item = MenuItem.objects.filter(id=row["menu_item_id"], is_available=True).first()
            if not menu_item:
                transaction.set_rollback(True)
                return Response({"detail": "One or more menu items are unavailable."}, status=400)
            OrderItem.objects.create(
                order=order,
                menu_item=menu_item,
                quantity=row["quantity"],
                unit_price=menu_item.price,
                note=row.get("note", ""),
            )

        calculate_order_total(order)
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class MyCurrentOrdersView(APIView):
    permission_classes = [IsTableCustomer]

    def get(self, request):
        table = request.user.table_session.table
        orders = Order.objects.filter(table=table).prefetch_related("items__menu_item")
        return Response(OrderSerializer(orders, many=True).data)


class AdminOrdersView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        orders = Order.objects.select_related("table").prefetch_related("items__menu_item").all()
        return Response(OrderSerializer(orders, many=True).data)


class AdminOrderStatusUpdateView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, order_id):
        order = Order.objects.filter(id=order_id).first()
        if not order:
            return Response({"detail": "Order not found."}, status=404)

        serializer = OrderStatusSerializer(order, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(OrderSerializer(order).data)
