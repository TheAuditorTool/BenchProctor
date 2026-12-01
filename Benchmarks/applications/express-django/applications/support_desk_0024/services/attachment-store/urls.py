from django.http import JsonResponse
from django.urls import path
from attachment_store import store_attachment
from rotate_policy import rotate_policy
from compact_threshold import compact_threshold
from compact_index import compact_index
from build_report import build_report
from merge_manifest import merge_manifest
from reconcile_header import reconcile_header


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("store_attachment", store_attachment),
    path("rotate_policy", rotate_policy),
    path("compact_threshold", compact_threshold),
    path("compact_index", compact_index),
    path("build_report", build_report),
    path("merge_manifest", merge_manifest),
    path("reconcile_header", reconcile_header),
]
