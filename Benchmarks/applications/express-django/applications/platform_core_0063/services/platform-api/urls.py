from django.http import JsonResponse
from django.urls import path
from tenant_provision import provision_tenant
from format_config import format_config
from export_schedule import export_schedule
from rotate_schedule import rotate_schedule
from fetch_receipt import fetch_receipt
from audit_checkpoint import audit_checkpoint
from load_batch import load_batch


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("provision_tenant", provision_tenant),
    path("format_config/<path_param>", format_config),
    path("export_schedule", export_schedule),
    path("rotate_schedule", rotate_schedule),
    path("fetch_receipt", fetch_receipt),
    path("audit_checkpoint", audit_checkpoint),
    path("load_batch", load_batch),
]
