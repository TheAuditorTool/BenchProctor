from django.http import JsonResponse
from django.urls import path
from carrier_dispatch import dispatch_carrier
from reconcile_snapshot import reconcile_snapshot
from format_snapshot import format_snapshot
from resolve_index import resolve_index
from rotate_receipt import rotate_receipt
from prune_manifest import prune_manifest
from verify_record import verify_record


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("dispatch_carrier", dispatch_carrier),
    path("reconcile_snapshot", reconcile_snapshot),
    path("format_snapshot", format_snapshot),
    path("resolve_index", resolve_index),
    path("rotate_receipt", rotate_receipt),
    path("prune_manifest", prune_manifest),
    path("verify_record", verify_record),
]
