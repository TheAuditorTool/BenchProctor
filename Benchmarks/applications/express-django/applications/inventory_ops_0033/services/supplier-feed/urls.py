from django.http import JsonResponse
from django.urls import path
from supplier_feed import pull_supplier_feed
from publish_supplier import publish_supplier
from reconcile_ledger import reconcile_ledger
from validate_window import validate_window
from audit_reservation import audit_reservation
from publish_record import publish_record
from merge_bundle import merge_bundle
from rotate_bundle import rotate_bundle


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("pull_supplier_feed", pull_supplier_feed),
    path("publish_supplier", publish_supplier),
    path("reconcile_ledger/<path_param>", reconcile_ledger),
    path("validate_window", validate_window),
    path("audit_reservation", audit_reservation),
    path("publish_record", publish_record),
    path("merge_bundle", merge_bundle),
    path("rotate_bundle", rotate_bundle),
]
