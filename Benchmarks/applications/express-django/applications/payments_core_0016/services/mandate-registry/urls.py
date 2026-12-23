from django.http import JsonResponse
from django.urls import path
from mandate_register import register_mandate
from build_payout import build_payout
from build_wallet import build_wallet
from summarize_receipt import summarize_receipt
from prune_bundle import prune_bundle
from audit_schedule import audit_schedule
from enrich_summary import enrich_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("register_mandate", register_mandate),
    path("build_payout", build_payout),
    path("build_wallet", build_wallet),
    path("summarize_receipt", summarize_receipt),
    path("prune_bundle", prune_bundle),
    path("audit_schedule", audit_schedule),
    path("enrich_summary", enrich_summary),
]
