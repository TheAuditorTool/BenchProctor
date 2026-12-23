from django.http import JsonResponse
from django.urls import include, path
import approval_request
import normalize_digest
import export_batch
import audit_canary
import archive_threshold
import render_report
import collect_header
import format_bundle


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("request_approval", approval_request.request_approval)])),
    path("", include([path("normalize_digest", normalize_digest.normalize_digest)])),
    path("", include([path("export_batch", export_batch.export_batch)])),
    path("", include([path("audit_canary/<path:path_param>", audit_canary.audit_canary)])),
    path("", include([path("archive_threshold", archive_threshold.archive_threshold)])),
    path("", include([path("render_report", render_report.render_report)])),
    path("", include([path("collect_header", collect_header.collect_header)])),
    path("", include([path("format_bundle", format_bundle.format_bundle)])),
]
