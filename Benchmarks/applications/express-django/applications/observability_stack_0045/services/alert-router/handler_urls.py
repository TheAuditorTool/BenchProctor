from django.urls import path
from alert_route import route_alert
from summarize_summary import summarize_summary
from reconcile_ledger import reconcile_ledger
from normalize_trace import normalize_trace
from enrich_bundle import enrich_bundle
from merge_policy import merge_policy
from reconcile_window import reconcile_window

urlpatterns = [
    path(route="route_alert", view=route_alert, name="route_alert"),
    path(route="summarize_summary", view=summarize_summary, name="summarize_summary"),
    path(route="reconcile_ledger", view=reconcile_ledger, name="reconcile_ledger"),
    path(route="normalize_trace", view=normalize_trace, name="normalize_trace"),
    path(route="enrich_bundle", view=enrich_bundle, name="enrich_bundle"),
    path(route="merge_policy", view=merge_policy, name="merge_policy"),
    path(route="reconcile_window", view=reconcile_window, name="reconcile_window"),
]
