from celery import shared_task
from django.utils import timezone
from .models import Task

@shared_task(bind=True, max_retries=3)
def execute_task(self, task_id):
    try:
        task = Task.objects.get(id=task_id)

        # Simulated task execution
        print(f"Executing task {task.id}")

        # You can simulate failure for testing:
        # raise Exception("Random failure")

        task.status = "completed"
        task.save()

    except Exception as exc:
        task = Task.objects.get(id=task_id)

        task.retry_count += 1
        task.save()

        if task.retry_count >= 3:
            task.status = "failed"
            task.save()
        else:
            raise self.retry(exc=exc, countdown=10)
