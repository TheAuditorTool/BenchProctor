from django.http import JsonResponse
from django.urls import path
from retention_sweep import sweep_retention
from collect_report import collect_report
from reconcile_config import reconcile_config
from build_schedule import build_schedule
from summarize_config import summarize_config
from build_receipt import build_receipt
from format_config import format_config
from validate_window import validate_window


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("sweep_retention", sweep_retention),
    path("collect_report", collect_report),
    path("reconcile_config", reconcile_config),
    path("build_schedule", build_schedule),
    path("summarize_config", summarize_config),
    path("build_receipt", build_receipt),
    path("format_config", format_config),
    path("validate_window", validate_window),
]
