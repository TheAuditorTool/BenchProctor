from django.http import JsonResponse
from django.urls import path, re_path
from asset_attach import attach_asset
from reconcile_header import reconcile_header
from merge_taxonomy import merge_taxonomy
from fetch_revision import fetch_revision
from render_threshold import render_threshold
from archive_window import archive_window
from compact_roster import compact_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^attach_asset$", attach_asset, name="attach_asset"),
    re_path(r"^reconcile_header$", reconcile_header, name="reconcile_header"),
    re_path(r"^merge_taxonomy$", merge_taxonomy, name="merge_taxonomy"),
    re_path(r"^fetch_revision$", fetch_revision, name="fetch_revision"),
    re_path(r"^render_threshold$", render_threshold, name="render_threshold"),
    re_path(r"^archive_window$", archive_window, name="archive_window"),
    re_path(r"^compact_roster$", compact_roster, name="compact_roster"),
]
