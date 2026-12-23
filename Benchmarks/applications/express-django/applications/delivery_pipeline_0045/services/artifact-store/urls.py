from django.http import JsonResponse
from django.urls import path, re_path
from artifact_publish import publish_artifact
from enrich_checkpoint import enrich_checkpoint
from audit_bundle import audit_bundle
from verify_roster import verify_roster
from merge_canary import merge_canary
from summarize_config import summarize_config
from render_ledger import render_ledger


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^publish_artifact$", publish_artifact, name="publish_artifact"),
    re_path(r"^enrich_checkpoint$", enrich_checkpoint, name="enrich_checkpoint"),
    re_path(r"^audit_bundle$", audit_bundle, name="audit_bundle"),
    re_path(r"^verify_roster$", verify_roster, name="verify_roster"),
    re_path(r"^merge_canary$", merge_canary, name="merge_canary"),
    re_path(r"^summarize_config$", summarize_config, name="summarize_config"),
    re_path(r"^render_ledger$", render_ledger, name="render_ledger"),
]
