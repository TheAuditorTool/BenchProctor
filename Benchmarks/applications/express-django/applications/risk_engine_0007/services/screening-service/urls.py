from django.http import JsonResponse
from django.urls import path
from screening_run import run_screening
from load_snapshot import load_snapshot
from archive_record import archive_record
from publish_threshold import publish_threshold
from export_manifest import export_manifest
from reconcile_screening import reconcile_screening
from audit_report import audit_report
from resolve_record import resolve_record


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("run_screening", run_screening),
    path("load_snapshot", load_snapshot),
    path("archive_record", archive_record),
    path("publish_threshold", publish_threshold),
    path("export_manifest", export_manifest),
    path("reconcile_screening", reconcile_screening),
    path("audit_report", audit_report),
    path("resolve_record", resolve_record),
]
