from django.http import JsonResponse
from django.urls import path
from manifest_build import build_manifest
from publish_checkpoint import publish_checkpoint
from compact_config import compact_config
from archive_threshold import archive_threshold
from compact_digest import compact_digest
from prune_ledger import prune_ledger
from build_ledger import build_ledger
from reconcile_window import reconcile_window


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("build_manifest", build_manifest),
    path("publish_checkpoint", publish_checkpoint),
    path("compact_config", compact_config),
    path("archive_threshold", archive_threshold),
    path("compact_digest", compact_digest),
    path("prune_ledger", prune_ledger),
    path("build_ledger", build_ledger),
    path("reconcile_window", reconcile_window),
]
