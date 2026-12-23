from django.http import JsonResponse
from django.urls import path, re_path
from carrier_dispatch import dispatch_carrier
from load_digest import load_digest
from reconcile_record import reconcile_record
from prune_summary import prune_summary
from fetch_summary import fetch_summary
from rotate_schedule import rotate_schedule
from resolve_waybill import resolve_waybill
from resolve_index import resolve_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^dispatch_carrier$", dispatch_carrier, name="dispatch_carrier"),
    re_path(r"^load_digest$", load_digest, name="load_digest"),
    re_path(r"^reconcile_record$", reconcile_record, name="reconcile_record"),
    re_path(r"^prune_summary$", prune_summary, name="prune_summary"),
    re_path(r"^fetch_summary$", fetch_summary, name="fetch_summary"),
    re_path(r"^rotate_schedule$", rotate_schedule, name="rotate_schedule"),
    re_path(r"^resolve_waybill$", resolve_waybill, name="resolve_waybill"),
    re_path(r"^resolve_index$", resolve_index, name="resolve_index"),
]
