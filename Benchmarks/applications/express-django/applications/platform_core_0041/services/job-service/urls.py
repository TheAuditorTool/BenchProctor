from django.http import JsonResponse
from django.urls import path
from job_schedule import schedule_job
from normalize_index import normalize_index
from summarize_config import summarize_config
from normalize_report import normalize_report
from reconcile_policy import reconcile_policy
from render_manifest import render_manifest
from audit_batch import audit_batch
from render_bundle import render_bundle


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("schedule_job", schedule_job),
    path("normalize_index", normalize_index),
    path("summarize_config", summarize_config),
    path("normalize_report", normalize_report),
    path("reconcile_policy", reconcile_policy),
    path("render_manifest", render_manifest),
    path("audit_batch", audit_batch),
    path("render_bundle", render_bundle),
]
