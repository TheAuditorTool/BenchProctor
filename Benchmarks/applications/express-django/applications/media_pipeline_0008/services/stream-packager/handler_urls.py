from django.urls import path
from stream_manifest import build_manifest
from audit_manifest import audit_manifest
from prune_checkpoint import prune_checkpoint
from export_bundle import export_bundle
from archive_report import archive_report
from publish_ledger import publish_ledger
from render_batch import render_batch

urlpatterns = [
    path(route="build_manifest", view=build_manifest, name="build_manifest"),
    path(route="audit_manifest", view=audit_manifest, name="audit_manifest"),
    path(route="prune_checkpoint", view=prune_checkpoint, name="prune_checkpoint"),
    path(route="export_bundle", view=export_bundle, name="export_bundle"),
    path(route="archive_report", view=archive_report, name="archive_report"),
    path(route="publish_ledger", view=publish_ledger, name="publish_ledger"),
    path(route="render_batch", view=render_batch, name="render_batch"),
]
