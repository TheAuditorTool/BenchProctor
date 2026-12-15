from django.http import JsonResponse
from django.urls import path
from recovery_start import start_recovery
from render_checkpoint import render_checkpoint
from merge_bundle import merge_bundle
from archive_snapshot import archive_snapshot
from archive_token import archive_token
from enrich_ledger import enrich_ledger
from validate_profile import validate_profile
from summarize_consent import summarize_consent


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("start_recovery", start_recovery),
    path("render_checkpoint", render_checkpoint),
    path("merge_bundle", merge_bundle),
    path("archive_snapshot", archive_snapshot),
    path("archive_token", archive_token),
    path("enrich_ledger", enrich_ledger),
    path("validate_profile", validate_profile),
    path("summarize_consent", summarize_consent),
]
