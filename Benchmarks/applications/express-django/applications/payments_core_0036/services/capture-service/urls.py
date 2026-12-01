from django.http import JsonResponse
from django.urls import path
from capture_settle import settle_capture
from validate_checkpoint import validate_checkpoint
from normalize_header import normalize_header
from fetch_checkpoint import fetch_checkpoint
from load_ledger import load_ledger
from reconcile_receipt import reconcile_receipt
from prune_threshold import prune_threshold


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("settle_capture", settle_capture),
    path("validate_checkpoint", validate_checkpoint),
    path("normalize_header", normalize_header),
    path("fetch_checkpoint", fetch_checkpoint),
    path("load_ledger", load_ledger),
    path("reconcile_receipt", reconcile_receipt),
    path("prune_threshold", prune_threshold),
]
