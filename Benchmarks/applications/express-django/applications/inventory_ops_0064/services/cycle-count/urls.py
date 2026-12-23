from django.http import JsonResponse
from django.urls import path
from cycle_count import run_cycle_count
from archive_report import archive_report
from resolve_summary import resolve_summary
from format_window import format_window
from audit_checkpoint import audit_checkpoint
from enrich_allocation import enrich_allocation
from render_snapshot import render_snapshot


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("run_cycle_count", run_cycle_count),
    path("archive_report", archive_report),
    path("resolve_summary", resolve_summary),
    path("format_window", format_window),
    path("audit_checkpoint", audit_checkpoint),
    path("enrich_allocation", enrich_allocation),
    path("render_snapshot", render_snapshot),
]
