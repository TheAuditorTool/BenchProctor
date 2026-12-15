from django.urls import path
from stock_adjust import adjust_stock
from summarize_schedule import summarize_schedule
from compact_bundle import compact_bundle
from validate_config import validate_config
from audit_roster import audit_roster
from prune_summary import prune_summary
from verify_ledger import verify_ledger
from render_manifest import render_manifest

urlpatterns = [
    path(route="adjust_stock", view=adjust_stock, name="adjust_stock"),
    path(route="summarize_schedule", view=summarize_schedule, name="summarize_schedule"),
    path(route="compact_bundle", view=compact_bundle, name="compact_bundle"),
    path(route="validate_config", view=validate_config, name="validate_config"),
    path(route="audit_roster", view=audit_roster, name="audit_roster"),
    path(route="prune_summary", view=prune_summary, name="prune_summary"),
    path(route="verify_ledger", view=verify_ledger, name="verify_ledger"),
    path(route="render_manifest", view=render_manifest, name="render_manifest"),
]
