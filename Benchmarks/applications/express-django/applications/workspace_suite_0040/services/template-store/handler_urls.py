from django.urls import path
from template_apply import apply_template
from annotate_bundle import annotate_bundle
from format_comment import format_comment
from merge_header import merge_header
from annotate_report import annotate_report
from archive_header import archive_header
from summarize_report import summarize_report

urlpatterns = [
    path(route="apply_template", view=apply_template, name="apply_template"),
    path(route="annotate_bundle", view=annotate_bundle, name="annotate_bundle"),
    path(route="format_comment", view=format_comment, name="format_comment"),
    path(route="merge_header", view=merge_header, name="merge_header"),
    path(route="annotate_report", view=annotate_report, name="annotate_report"),
    path(route="archive_header", view=archive_header, name="archive_header"),
    path(route="summarize_report/<path:path_param>", view=summarize_report, name="summarize_report"),
]
