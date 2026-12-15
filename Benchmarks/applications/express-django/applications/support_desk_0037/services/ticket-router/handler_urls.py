from django.urls import path
from ticket_route import route_ticket
from summarize_threshold import summarize_threshold
from merge_report import merge_report
from format_profile import format_profile
from validate_digest import validate_digest
from summarize_config import summarize_config
from reconcile_manifest import reconcile_manifest
from export_escalation import export_escalation

urlpatterns = [
    path(route="route_ticket", view=route_ticket, name="route_ticket"),
    path(route="summarize_threshold", view=summarize_threshold, name="summarize_threshold"),
    path(route="merge_report", view=merge_report, name="merge_report"),
    path(route="format_profile", view=format_profile, name="format_profile"),
    path(route="validate_digest", view=validate_digest, name="validate_digest"),
    path(route="summarize_config", view=summarize_config, name="summarize_config"),
    path(route="reconcile_manifest", view=reconcile_manifest, name="reconcile_manifest"),
    path(route="export_escalation", view=export_escalation, name="export_escalation"),
]
