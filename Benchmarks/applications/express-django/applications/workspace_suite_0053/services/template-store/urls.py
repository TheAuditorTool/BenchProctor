from django.http import JsonResponse
from django.urls import path
from template_apply import apply_template
from archive_snapshot import archive_snapshot
from load_threshold import load_threshold
from reconcile_bundle import reconcile_bundle
from build_report import build_report
from summarize_header import summarize_header
from compact_threshold import compact_threshold
from fetch_schedule import fetch_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("apply_template", apply_template),
    path("archive_snapshot", archive_snapshot),
    path("load_threshold", load_threshold),
    path("reconcile_bundle", reconcile_bundle),
    path("build_report", build_report),
    path("summarize_header", summarize_header),
    path("compact_threshold", compact_threshold),
    path("fetch_schedule", fetch_schedule),
]
