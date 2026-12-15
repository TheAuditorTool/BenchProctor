from django.http import JsonResponse
from django.urls import include, path
import cart_update
import publish_header
import summarize_promotion
import format_manifest
import verify_index
import load_header
import normalize_window
import annotate_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("update_cart", cart_update.update_cart)])),
    path("", include([path("publish_header", publish_header.publish_header)])),
    path("", include([path("summarize_promotion", summarize_promotion.summarize_promotion)])),
    path("", include([path("format_manifest", format_manifest.format_manifest)])),
    path("", include([path("verify_index", verify_index.verify_index)])),
    path("", include([path("load_header", load_header.load_header)])),
    path("", include([path("normalize_window", normalize_window.normalize_window)])),
    path("", include([path("annotate_manifest", annotate_manifest.annotate_manifest)])),
]
