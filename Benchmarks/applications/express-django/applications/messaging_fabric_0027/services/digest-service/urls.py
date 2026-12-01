from django.http import JsonResponse
from django.urls import path
from digest_roll import roll_digest
from verify_ledger import verify_ledger
from fetch_policy import fetch_policy
from validate_delivery import validate_delivery
from load_manifest import load_manifest
from build_policy import build_policy
from prune_policy import prune_policy
from validate_summary import validate_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("roll_digest", roll_digest),
    path("verify_ledger", verify_ledger),
    path("fetch_policy", fetch_policy),
    path("validate_delivery", validate_delivery),
    path("load_manifest", load_manifest),
    path("build_policy", build_policy),
    path("prune_policy", prune_policy),
    path("validate_summary", validate_summary),
]
