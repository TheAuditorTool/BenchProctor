from django.http import JsonResponse
from django.urls import include, path
import alert_route
import merge_ledger
import summarize_manifest
import annotate_receipt
import rotate_digest
import annotate_alert
import audit_trace
import normalize_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("route_alert", alert_route.route_alert)])),
    path("", include([path("merge_ledger", merge_ledger.merge_ledger)])),
    path("", include([path("summarize_manifest", summarize_manifest.summarize_manifest)])),
    path("", include([path("annotate_receipt", annotate_receipt.annotate_receipt)])),
    path("", include([path("rotate_digest", rotate_digest.rotate_digest)])),
    path("", include([path("annotate_alert", annotate_alert.annotate_alert)])),
    path("", include([path("audit_trace", audit_trace.audit_trace)])),
    path("", include([path("normalize_config", normalize_config.normalize_config)])),
]
