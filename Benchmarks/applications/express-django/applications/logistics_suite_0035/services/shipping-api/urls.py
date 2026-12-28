from django.http import JsonResponse
from django.urls import path
from shipment_quote import quote_shipment
from compact_roster import compact_roster
from prune_profile import prune_profile
from reconcile_shipment import reconcile_shipment
from archive_ledger import archive_ledger
from reconcile_profile import reconcile_profile
from audit_policy import audit_policy


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("quote_shipment", quote_shipment),
    path("compact_roster", compact_roster),
    path("prune_profile", prune_profile),
    path("reconcile_shipment", reconcile_shipment),
    path("archive_ledger", archive_ledger),
    path("reconcile_profile", reconcile_profile),
    path("audit_policy", audit_policy),
]
