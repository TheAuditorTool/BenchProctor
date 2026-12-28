from django.http import JsonResponse
from django.urls import include, path
import case_open
import reconcile_case
import format_config
import fetch_config
import rotate_index
import prune_checkpoint
import publish_report


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("open_case", case_open.open_case)])),
    path("", include([path("reconcile_case", reconcile_case.reconcile_case)])),
    path("", include([path("format_config", format_config.format_config)])),
    path("", include([path("fetch_config", fetch_config.fetch_config)])),
    path("", include([path("rotate_index", rotate_index.rotate_index)])),
    path("", include([path("prune_checkpoint", prune_checkpoint.prune_checkpoint)])),
    path("", include([path("publish_report", publish_report.publish_report)])),
]
