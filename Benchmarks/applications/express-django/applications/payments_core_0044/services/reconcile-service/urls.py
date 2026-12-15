from django.http import JsonResponse
from django.urls import path, re_path
from reconcile_batch import run_reconciliation
from audit_digest import audit_digest
from verify_summary import verify_summary
from export_receipt import export_receipt
from fetch_batch import fetch_batch
from publish_receipt import publish_receipt
from fetch_mandate import fetch_mandate


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^run_reconciliation$", run_reconciliation, name="run_reconciliation"),
    re_path(r"^audit_digest$", audit_digest, name="audit_digest"),
    re_path(r"^verify_summary$", verify_summary, name="verify_summary"),
    re_path(r"^export_receipt$", export_receipt, name="export_receipt"),
    re_path(r"^fetch_batch$", fetch_batch, name="fetch_batch"),
    re_path(r"^publish_receipt$", publish_receipt, name="publish_receipt"),
    re_path(r"^fetch_mandate$", fetch_mandate, name="fetch_mandate"),
]
