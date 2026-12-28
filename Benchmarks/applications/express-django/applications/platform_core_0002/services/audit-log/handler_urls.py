from django.urls import path
from audit_append import append_audit
from validate_digest import validate_digest
from reconcile_secret import reconcile_secret
from verify_receipt import verify_receipt
from summarize_snapshot import summarize_snapshot
from annotate_profile import annotate_profile
from annotate_quota import annotate_quota

urlpatterns = [
    path(route="append_audit", view=append_audit, name="append_audit"),
    path(route="validate_digest", view=validate_digest, name="validate_digest"),
    path(route="reconcile_secret", view=reconcile_secret, name="reconcile_secret"),
    path(route="verify_receipt", view=verify_receipt, name="verify_receipt"),
    path(route="summarize_snapshot", view=summarize_snapshot, name="summarize_snapshot"),
    path(route="annotate_profile", view=annotate_profile, name="annotate_profile"),
    path(route="annotate_quota", view=annotate_quota, name="annotate_quota"),
]
