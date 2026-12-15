from django.http import JsonResponse
from django.urls import include, path
import share_grant
import format_ledger
import enrich_digest
import export_config
import audit_checkpoint
import audit_report
import build_window


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("grant_share", share_grant.grant_share)])),
    path("", include([path("format_ledger", format_ledger.format_ledger)])),
    path("", include([path("enrich_digest", enrich_digest.enrich_digest)])),
    path("", include([path("export_config", export_config.export_config)])),
    path("", include([path("audit_checkpoint", audit_checkpoint.audit_checkpoint)])),
    path("", include([path("audit_report", audit_report.audit_report)])),
    path("", include([path("build_window", build_window.build_window)])),
]
