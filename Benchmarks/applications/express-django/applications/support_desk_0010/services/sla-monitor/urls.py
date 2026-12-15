from django.http import JsonResponse
from django.urls import path
from sla_check import check_sla
from enrich_macro import enrich_macro
from verify_config import verify_config
from validate_threshold import validate_threshold
from summarize_escalation import summarize_escalation
from fetch_summary import fetch_summary
from summarize_receipt import summarize_receipt


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("check_sla", check_sla),
    path("enrich_macro", enrich_macro),
    path("verify_config", verify_config),
    path("validate_threshold", validate_threshold),
    path("summarize_escalation", summarize_escalation),
    path("fetch_summary", fetch_summary),
    path("summarize_receipt/<path:path_param>", summarize_receipt),
]
