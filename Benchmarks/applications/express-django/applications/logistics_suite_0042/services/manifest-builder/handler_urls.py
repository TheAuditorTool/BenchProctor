from django.urls import path
from manifest_build import build_manifest
from collect_checkpoint import collect_checkpoint
from prune_manifest import prune_manifest
from fetch_threshold import fetch_threshold
from publish_digest import publish_digest
from verify_label import verify_label
from compact_record import compact_record

urlpatterns = [
    path(route="build_manifest", view=build_manifest, name="build_manifest"),
    path(route="collect_checkpoint", view=collect_checkpoint, name="collect_checkpoint"),
    path(route="prune_manifest", view=prune_manifest, name="prune_manifest"),
    path(route="fetch_threshold", view=fetch_threshold, name="fetch_threshold"),
    path(route="publish_digest", view=publish_digest, name="publish_digest"),
    path(route="verify_label/<path:path_param>", view=verify_label, name="verify_label"),
    path(route="compact_record", view=compact_record, name="compact_record"),
]
