from rest_framework import viewsets, status, generics
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from django.utils import timezone
from django.contrib.auth.models import User

from .models import Task
from .serializers import TaskSerializer
from .tasks import execute_task


# -------------------------------
# TASK VIEWSET
# -------------------------------
class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]

    # Only show tasks of logged-in user
    def get_queryset(self):
        return Task.objects.filter(
            created_by=self.request.user
        ).order_by("-created_at")

    # Create task + schedule Celery
    def perform_create(self, serializer):
        task = serializer.save(created_by=self.request.user)

        if task.scheduled_time:
            delay_seconds = (
                task.scheduled_time - timezone.now()
            ).total_seconds()

            if delay_seconds > 0:
                execute_task.apply_async(
                    args=[task.id],
                    countdown=delay_seconds
                )
            else:
                execute_task.delay(task.id)

    # Manual complete endpoint
    @action(detail=True, methods=['patch'])
    def complete(self, request, pk=None):
        task = self.get_object()
        task.status = "completed"
        task.save()
        return Response({"message": "Task marked as completed"})


# -------------------------------
# USER REGISTRATION
# -------------------------------
from rest_framework import serializers


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["username", "email", "password"]

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"]
        )
        return user


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
