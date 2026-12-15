from django.http import JsonResponse
from django.urls import path
from sku_lookup import lookup_sku
from render_policy import render_policy
from normalize_receipt import normalize_receipt
from verify_record import verify_record
from export_record import export_record
from fetch_roster import fetch_roster
from enrich_allocation import enrich_allocation
from audit_batch import audit_batch


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("lookup_sku", lookup_sku),
    path("render_policy", render_policy),
    path("normalize_receipt", normalize_receipt),
    path("verify_record", verify_record),
    path("export_record", export_record),
    path("fetch_roster", fetch_roster),
    path("enrich_allocation", enrich_allocation),
    path("audit_batch", audit_batch),
]
