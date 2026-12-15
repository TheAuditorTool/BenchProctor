from django.http import JsonResponse
from django.urls import include, path
import metadata_index
import format_header
import format_caption
import export_digest
import collect_window
import prune_bundle
import reconcile_header


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("index_metadata", metadata_index.index_metadata)])),
    path("", include([path("format_header", format_header.format_header)])),
    path("", include([path("format_caption", format_caption.format_caption)])),
    path("", include([path("export_digest", export_digest.export_digest)])),
    path("", include([path("collect_window", collect_window.collect_window)])),
    path("", include([path("prune_bundle", prune_bundle.prune_bundle)])),
    path("", include([path("reconcile_header", reconcile_header.reconcile_header)])),
]
