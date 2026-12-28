from django.urls import path
from stream_manifest import build_manifest
from merge_window import merge_window
from publish_summary import publish_summary
from merge_policy import merge_policy
from archive_batch import archive_batch
from export_report import export_report
from merge_rendition import merge_rendition

urlpatterns = [
    path(route="build_manifest", view=build_manifest, name="build_manifest"),
    path(route="merge_window", view=merge_window, name="merge_window"),
    path(route="publish_summary", view=publish_summary, name="publish_summary"),
    path(route="merge_policy", view=merge_policy, name="merge_policy"),
    path(route="archive_batch", view=archive_batch, name="archive_batch"),
    path(route="export_report", view=export_report, name="export_report"),
    path(route="merge_rendition", view=merge_rendition, name="merge_rendition"),
]
