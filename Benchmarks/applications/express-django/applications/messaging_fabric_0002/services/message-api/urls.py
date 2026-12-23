from django.http import JsonResponse
from django.urls import include, path
import message_publish
import normalize_window
import resolve_batch
import render_snapshot
import load_window
import fetch_threshold
import render_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("publish_message", message_publish.publish_message)])),
    path("", include([path("normalize_window", normalize_window.normalize_window)])),
    path("", include([path("resolve_batch", resolve_batch.resolve_batch)])),
    path("", include([path("render_snapshot", render_snapshot.render_snapshot)])),
    path("", include([path("load_window", load_window.load_window)])),
    path("", include([path("fetch_threshold", fetch_threshold.fetch_threshold)])),
    path("", include([path("render_manifest", render_manifest.render_manifest)])),
]
