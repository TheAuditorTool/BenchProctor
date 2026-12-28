from django.http import JsonResponse
from django.urls import path, re_path
from metadata_index import index_metadata
from rotate_config import rotate_config
from load_rendition import load_rendition
from resolve_config import resolve_config
from verify_policy import verify_policy
from render_snapshot import render_snapshot
from fetch_window import fetch_window
from fetch_index import fetch_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^index_metadata$", index_metadata, name="index_metadata"),
    re_path(r"^rotate_config$", rotate_config, name="rotate_config"),
    re_path(r"^load_rendition$", load_rendition, name="load_rendition"),
    re_path(r"^resolve_config$", resolve_config, name="resolve_config"),
    re_path(r"^verify_policy$", verify_policy, name="verify_policy"),
    re_path(r"^render_snapshot$", render_snapshot, name="render_snapshot"),
    re_path(r"^fetch_window$", fetch_window, name="fetch_window"),
    re_path(r"^fetch_index$", fetch_index, name="fetch_index"),
]
