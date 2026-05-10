from rest_framework.permissions import BasePermission


class IsTableCustomer(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and not user.is_staff
            and hasattr(user, "table_session")
        )
