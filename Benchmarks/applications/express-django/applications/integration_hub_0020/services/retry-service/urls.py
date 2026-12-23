from django.http import JsonResponse
from django.urls import include, path
import retry_queue
import normalize_connector
import rotate_schedule
import resolve_bundle
import annotate_header
import prune_partner
import merge_window


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("queue_retry", retry_queue.queue_retry)])),
    path("", include([path("normalize_connector", normalize_connector.normalize_connector)])),
    path("", include([path("rotate_schedule", rotate_schedule.rotate_schedule)])),
    path("", include([path("resolve_bundle", resolve_bundle.resolve_bundle)])),
    path("", include([path("annotate_header", annotate_header.annotate_header)])),
    path("", include([path("prune_partner", prune_partner.prune_partner)])),
    path("", include([path("merge_window/<path:path_param>", merge_window.merge_window)])),
]
