from django.http import JsonResponse
from django.urls import include, path
import delivery_dispatch
import format_header
import archive_config
import render_report
import prune_digest
import enrich_index
import audit_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("dispatch_delivery", delivery_dispatch.dispatch_delivery)])),
    path("", include([path("format_header", format_header.format_header)])),
    path("", include([path("archive_config", archive_config.archive_config)])),
    path("", include([path("render_report", render_report.render_report)])),
    path("", include([path("prune_digest", prune_digest.prune_digest)])),
    path("", include([path("enrich_index", enrich_index.enrich_index)])),
    path("", include([path("audit_manifest", audit_manifest.audit_manifest)])),
]
