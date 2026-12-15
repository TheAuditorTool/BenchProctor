from django.urls import path
from consent_record import record_consent
from export_session import export_session
from reconcile_digest import reconcile_digest
from prune_window import prune_window
from merge_schedule import merge_schedule
from fetch_manifest import fetch_manifest
from summarize_session import summarize_session
from annotate_session import annotate_session

urlpatterns = [
    path(route="record_consent", view=record_consent, name="record_consent"),
    path(route="export_session", view=export_session, name="export_session"),
    path(route="reconcile_digest", view=reconcile_digest, name="reconcile_digest"),
    path(route="prune_window", view=prune_window, name="prune_window"),
    path(route="merge_schedule", view=merge_schedule, name="merge_schedule"),
    path(route="fetch_manifest", view=fetch_manifest, name="fetch_manifest"),
    path(route="summarize_session", view=summarize_session, name="summarize_session"),
    path(route="annotate_session", view=annotate_session, name="annotate_session"),
]
