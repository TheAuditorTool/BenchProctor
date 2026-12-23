from django.http import JsonResponse
from django.urls import include, path
import document_upload
import annotate_record
import collect_receipt
import export_manifest
import format_summary
import collect_threshold
import rotate_record


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("upload_document", document_upload.upload_document)])),
    path("", include([path("annotate_record", annotate_record.annotate_record)])),
    path("", include([path("collect_receipt", collect_receipt.collect_receipt)])),
    path("", include([path("export_manifest", export_manifest.export_manifest)])),
    path("", include([path("format_summary", format_summary.format_summary)])),
    path("", include([path("collect_threshold/<path:path_param>", collect_threshold.collect_threshold)])),
    path("", include([path("rotate_record", rotate_record.rotate_record)])),
]
