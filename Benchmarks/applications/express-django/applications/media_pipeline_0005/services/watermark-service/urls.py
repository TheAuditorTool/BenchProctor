from django.http import JsonResponse
from django.urls import path, re_path
from watermark_apply import apply_watermark
from rotate_stream import rotate_stream
from resolve_batch import resolve_batch
from build_asset import build_asset
from archive_rendition import archive_rendition
from archive_bundle import archive_bundle
from load_batch import load_batch
from summarize_threshold import summarize_threshold


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^apply_watermark$", apply_watermark, name="apply_watermark"),
    re_path(r"^rotate_stream$", rotate_stream, name="rotate_stream"),
    re_path(r"^resolve_batch$", resolve_batch, name="resolve_batch"),
    re_path(r"^build_asset$", build_asset, name="build_asset"),
    re_path(r"^archive_rendition$", archive_rendition, name="archive_rendition"),
    re_path(r"^archive_bundle$", archive_bundle, name="archive_bundle"),
    re_path(r"^load_batch$", load_batch, name="load_batch"),
    re_path(r"^summarize_threshold$", summarize_threshold, name="summarize_threshold"),
]
