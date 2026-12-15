from django.urls import path
from secret_fetch import fetch_secret
from export_roster import export_roster
from audit_batch import audit_batch
from format_report import format_report
from verify_manifest import verify_manifest
from validate_report import validate_report
from render_roster import render_roster

urlpatterns = [
    path(route="fetch_secret", view=fetch_secret, name="fetch_secret"),
    path(route="export_roster", view=export_roster, name="export_roster"),
    path(route="audit_batch", view=audit_batch, name="audit_batch"),
    path(route="format_report", view=format_report, name="format_report"),
    path(route="verify_manifest", view=verify_manifest, name="verify_manifest"),
    path(route="validate_report", view=validate_report, name="validate_report"),
    path(route="render_roster", view=render_roster, name="render_roster"),
]
