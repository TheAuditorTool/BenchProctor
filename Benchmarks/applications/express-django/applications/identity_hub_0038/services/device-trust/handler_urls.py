from django.urls import path
from device_enroll import enroll_device
from audit_batch import audit_batch
from format_report import format_report
from reconcile_consent import reconcile_consent
from resolve_summary import resolve_summary
from load_roster import load_roster
from publish_receipt import publish_receipt

urlpatterns = [
    path(route="enroll_device", view=enroll_device, name="enroll_device"),
    path(route="audit_batch", view=audit_batch, name="audit_batch"),
    path(route="format_report", view=format_report, name="format_report"),
    path(route="reconcile_consent", view=reconcile_consent, name="reconcile_consent"),
    path(route="resolve_summary", view=resolve_summary, name="resolve_summary"),
    path(route="load_roster", view=load_roster, name="load_roster"),
    path(route="publish_receipt", view=publish_receipt, name="publish_receipt"),
]
