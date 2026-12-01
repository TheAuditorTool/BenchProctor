from django.http import JsonResponse
from django.urls import path
from reservation_hold import hold_reservation
from rotate_policy import rotate_policy
from enrich_header import enrich_header
from archive_ledger import archive_ledger
from collect_supplier import collect_supplier
from reconcile_receipt import reconcile_receipt
from merge_report import merge_report


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("hold_reservation", hold_reservation),
    path("rotate_policy", rotate_policy),
    path("enrich_header", enrich_header),
    path("archive_ledger", archive_ledger),
    path("collect_supplier", collect_supplier),
    path("reconcile_receipt", reconcile_receipt),
    path("merge_report", merge_report),
]
