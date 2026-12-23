from django.urls import path
from mandate_register import register_mandate
from archive_window import archive_window
from format_dispute import format_dispute
from export_report import export_report
from reconcile_checkpoint import reconcile_checkpoint
from summarize_bundle import summarize_bundle
from export_ledger import export_ledger
from archive_bundle import archive_bundle

urlpatterns = [
    path(route="register_mandate", view=register_mandate, name="register_mandate"),
    path(route="archive_window", view=archive_window, name="archive_window"),
    path(route="format_dispute", view=format_dispute, name="format_dispute"),
    path(route="export_report", view=export_report, name="export_report"),
    path(route="reconcile_checkpoint", view=reconcile_checkpoint, name="reconcile_checkpoint"),
    path(route="summarize_bundle", view=summarize_bundle, name="summarize_bundle"),
    path(route="export_ledger", view=export_ledger, name="export_ledger"),
    path(route="archive_bundle", view=archive_bundle, name="archive_bundle"),
]
