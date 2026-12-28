from django.http import JsonResponse
from django.urls import path, re_path
from reconcile_batch import run_reconciliation
from audit_dispute import audit_dispute
from enrich_receipt import enrich_receipt
from normalize_policy import normalize_policy
from validate_receipt import validate_receipt
from fetch_roster import fetch_roster
from prune_schedule import prune_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^run_reconciliation$", run_reconciliation, name="run_reconciliation"),
    re_path(r"^audit_dispute$", audit_dispute, name="audit_dispute"),
    re_path(r"^enrich_receipt$", enrich_receipt, name="enrich_receipt"),
    re_path(r"^normalize_policy$", normalize_policy, name="normalize_policy"),
    re_path(r"^validate_receipt$", validate_receipt, name="validate_receipt"),
    re_path(r"^fetch_roster$", fetch_roster, name="fetch_roster"),
    re_path(r"^prune_schedule$", prune_schedule, name="prune_schedule"),
]
