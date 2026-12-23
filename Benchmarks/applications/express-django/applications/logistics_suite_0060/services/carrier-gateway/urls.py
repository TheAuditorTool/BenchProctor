from django.http import JsonResponse
from django.urls import path, re_path
from carrier_dispatch import dispatch_carrier
from reconcile_ledger import reconcile_ledger
from rotate_record import rotate_record
from build_receipt import build_receipt
from export_carrier import export_carrier
from enrich_threshold import enrich_threshold
from reconcile_schedule import reconcile_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^dispatch_carrier$", dispatch_carrier, name="dispatch_carrier"),
    re_path(r"^reconcile_ledger$", reconcile_ledger, name="reconcile_ledger"),
    re_path(r"^rotate_record$", rotate_record, name="rotate_record"),
    re_path(r"^build_receipt$", build_receipt, name="build_receipt"),
    re_path(r"^export_carrier$", export_carrier, name="export_carrier"),
    re_path(r"^enrich_threshold$", enrich_threshold, name="enrich_threshold"),
    re_path(r"^reconcile_schedule$", reconcile_schedule, name="reconcile_schedule"),
]
