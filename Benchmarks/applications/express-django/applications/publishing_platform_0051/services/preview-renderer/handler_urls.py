from django.urls import path
from preview_render import render_preview
from archive_roster import archive_roster
from export_config import export_config
from export_snapshot import export_snapshot
from build_receipt import build_receipt
from publish_roster import publish_roster
from summarize_index import summarize_index

urlpatterns = [
    path(route="render_preview", view=render_preview, name="render_preview"),
    path(route="archive_roster", view=archive_roster, name="archive_roster"),
    path(route="export_config", view=export_config, name="export_config"),
    path(route="export_snapshot", view=export_snapshot, name="export_snapshot"),
    path(route="build_receipt", view=build_receipt, name="build_receipt"),
    path(route="publish_roster", view=publish_roster, name="publish_roster"),
    path(route="summarize_index", view=summarize_index, name="summarize_index"),
]
