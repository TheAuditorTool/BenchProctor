from django.http import JsonResponse
from django.urls import path
from watermark_apply import apply_watermark
from fetch_rendition import fetch_rendition
from build_window import build_window
from prune_receipt import prune_receipt
from publish_profile import publish_profile
from publish_caption import publish_caption
from summarize_profile import summarize_profile
from export_digest import export_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("apply_watermark", apply_watermark),
    path("fetch_rendition", fetch_rendition),
    path("build_window", build_window),
    path("prune_receipt", prune_receipt),
    path("publish_profile", publish_profile),
    path("publish_caption", publish_caption),
    path("summarize_profile/<path_param>", summarize_profile),
    path("export_digest", export_digest),
]
