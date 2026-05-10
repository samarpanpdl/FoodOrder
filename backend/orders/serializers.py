from decimal import Decimal

from rest_framework import serializers

from .models import Category, MenuItem, Order, OrderItem, Table


class TableAuthSerializer(serializers.Serializer):
    table_code = serializers.CharField(max_length=20)


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name"]


class MenuItemSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)

    class Meta:
        model = MenuItem
        fields = ["id", "name", "description", "price", "is_available", "category"]


class OrderItemWriteSerializer(serializers.Serializer):
    menu_item_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1, default=1)
    note = serializers.CharField(required=False, allow_blank=True, max_length=255)


class OrderCreateSerializer(serializers.Serializer):
    items = OrderItemWriteSerializer(many=True)


class OrderItemSerializer(serializers.ModelSerializer):
    menu_item_name = serializers.CharField(source="menu_item.name", read_only=True)

    class Meta:
        model = OrderItem
        fields = ["id", "menu_item", "menu_item_name", "quantity", "unit_price", "note"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    table_code = serializers.CharField(source="table.code", read_only=True)

    class Meta:
        model = Order
        fields = ["id", "table", "table_code", "status", "total", "created_at", "items"]
        read_only_fields = ["table", "total", "created_at"]


class OrderStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ["status"]


def calculate_order_total(order: Order):
    total = Decimal("0.00")
    for item in order.items.all():
        total += item.unit_price * item.quantity
    order.total = total
    order.save(update_fields=["total"])

