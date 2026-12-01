from django.http import JsonResponse
from django.urls import path
from config_rollout import rollout_config
from audit_receipt import audit_receipt
from render_bundle import render_bundle
from verify_config import verify_config
from validate_quota import validate_quota
from validate_header import validate_header
from enrich_flag import enrich_flag


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("rollout_config", rollout_config),
    path("audit_receipt", audit_receipt),
    path("render_bundle", render_bundle),
    path("verify_config", verify_config),
    path("validate_quota", validate_quota),
    path("validate_header", validate_header),
    path("enrich_flag", enrich_flag),
]
