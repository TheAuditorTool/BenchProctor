from django.http import JsonResponse
from django.urls import path
from customs_declare import declare_customs
from compact_carrier import compact_carrier
from rotate_bundle import rotate_bundle
from format_manifest import format_manifest
from archive_bundle import archive_bundle
from summarize_header import summarize_header
from reconcile_schedule import reconcile_schedule
from audit_config import audit_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("declare_customs", declare_customs),
    path("compact_carrier", compact_carrier),
    path("rotate_bundle", rotate_bundle),
    path("format_manifest", format_manifest),
    path("archive_bundle", archive_bundle),
    path("summarize_header", summarize_header),
    path("reconcile_schedule", reconcile_schedule),
    path("audit_config", audit_config),
]
