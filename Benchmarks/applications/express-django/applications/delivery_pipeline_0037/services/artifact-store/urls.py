from django.http import JsonResponse
from django.urls import path
from artifact_publish import publish_artifact
from compact_manifest import compact_manifest
from verify_header import verify_header
from merge_digest import merge_digest
from validate_threshold import validate_threshold
from archive_bundle import archive_bundle
from compact_index import compact_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("publish_artifact", publish_artifact),
    path("compact_manifest", compact_manifest),
    path("verify_header", verify_header),
    path("merge_digest", merge_digest),
    path("validate_threshold", validate_threshold),
    path("archive_bundle", archive_bundle),
    path("compact_index", compact_index),
]
