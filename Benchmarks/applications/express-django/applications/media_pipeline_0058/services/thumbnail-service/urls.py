from django.http import JsonResponse
from django.urls import path
from thumbnail_render import render_thumbnail
from normalize_rendition import normalize_rendition
from resolve_roster import resolve_roster
from resolve_profile import resolve_profile
from rotate_index import rotate_index
from build_header import build_header
from summarize_asset import summarize_asset


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("render_thumbnail", render_thumbnail),
    path("normalize_rendition", normalize_rendition),
    path("resolve_roster", resolve_roster),
    path("resolve_profile", resolve_profile),
    path("rotate_index", rotate_index),
    path("build_header", build_header),
    path("summarize_asset", summarize_asset),
]
