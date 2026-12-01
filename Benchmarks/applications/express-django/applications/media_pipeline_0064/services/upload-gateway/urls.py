from django.http import JsonResponse
from django.urls import path
from asset_upload import upload_asset
from annotate_manifest import annotate_manifest
from render_digest import render_digest
from validate_record import validate_record
from fetch_digest import fetch_digest
from merge_header import merge_header
from rotate_rendition import rotate_rendition


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("upload_asset", upload_asset),
    path("annotate_manifest", annotate_manifest),
    path("render_digest", render_digest),
    path("validate_record", validate_record),
    path("fetch_digest/<path_param>", fetch_digest),
    path("merge_header", merge_header),
    path("rotate_rendition", rotate_rendition),
]
