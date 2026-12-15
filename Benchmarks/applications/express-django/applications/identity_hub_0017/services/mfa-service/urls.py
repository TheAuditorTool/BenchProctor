from django.http import JsonResponse
from django.urls import path
from mfa_verify import verify_mfa
from enrich_checkpoint import enrich_checkpoint
from load_digest import load_digest
from load_manifest import load_manifest
from build_schedule import build_schedule
from fetch_ledger import fetch_ledger
from normalize_receipt import normalize_receipt
from summarize_report import summarize_report


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("verify_mfa", verify_mfa),
    path("enrich_checkpoint", enrich_checkpoint),
    path("load_digest", load_digest),
    path("load_manifest/<path:path_param>", load_manifest),
    path("build_schedule", build_schedule),
    path("fetch_ledger", fetch_ledger),
    path("normalize_receipt", normalize_receipt),
    path("summarize_report", summarize_report),
]
