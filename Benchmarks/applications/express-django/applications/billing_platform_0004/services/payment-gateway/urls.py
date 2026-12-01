from django.http import JsonResponse
from django.urls import path
from payment_capture import capture_payment
from fetch_snapshot import fetch_snapshot
from audit_invoice import audit_invoice
from compact_bundle import compact_bundle
from merge_schedule import merge_schedule
from compact_invoice import compact_invoice
from collect_ledger import collect_ledger


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("capture_payment", capture_payment),
    path("fetch_snapshot", fetch_snapshot),
    path("audit_invoice", audit_invoice),
    path("compact_bundle", compact_bundle),
    path("merge_schedule", merge_schedule),
    path("compact_invoice", compact_invoice),
    path("collect_ledger", collect_ledger),
]
