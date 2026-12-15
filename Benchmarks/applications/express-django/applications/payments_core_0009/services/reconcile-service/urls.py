from django.http import JsonResponse
from django.urls import path
from reconcile_batch import run_reconciliation
from merge_payout import merge_payout
from load_policy import load_policy
from audit_mandate import audit_mandate
from reconcile_wallet import reconcile_wallet
from build_schedule import build_schedule
from render_wallet import render_wallet
from archive_summary import archive_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("run_reconciliation", run_reconciliation),
    path("merge_payout", merge_payout),
    path("load_policy", load_policy),
    path("audit_mandate", audit_mandate),
    path("reconcile_wallet", reconcile_wallet),
    path("build_schedule", build_schedule),
    path("render_wallet", render_wallet),
    path("archive_summary", archive_summary),
]
