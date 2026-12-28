from django.urls import path
from thumbnail_render import render_thumbnail
from export_receipt import export_receipt
from build_ledger import build_ledger
from archive_manifest import archive_manifest
from load_policy import load_policy
from build_header import build_header
from merge_snapshot import merge_snapshot

urlpatterns = [
    path(route="render_thumbnail", view=render_thumbnail, name="render_thumbnail"),
    path(route="export_receipt", view=export_receipt, name="export_receipt"),
    path(route="build_ledger", view=build_ledger, name="build_ledger"),
    path(route="archive_manifest", view=archive_manifest, name="archive_manifest"),
    path(route="load_policy", view=load_policy, name="load_policy"),
    path(route="build_header", view=build_header, name="build_header"),
    path(route="merge_snapshot", view=merge_snapshot, name="merge_snapshot"),
]
