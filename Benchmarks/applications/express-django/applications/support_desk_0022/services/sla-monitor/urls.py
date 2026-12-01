from django.http import JsonResponse
from django.urls import path
from sla_check import check_sla
from enrich_roster import enrich_roster
from normalize_digest import normalize_digest
from format_escalation import format_escalation
from verify_roster import verify_roster
from validate_schedule import validate_schedule
from reconcile_macro import reconcile_macro


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("check_sla", check_sla),
    path("enrich_roster", enrich_roster),
    path("normalize_digest", normalize_digest),
    path("format_escalation", format_escalation),
    path("verify_roster", verify_roster),
    path("validate_schedule", validate_schedule),
    path("reconcile_macro/<path_param>", reconcile_macro),
]
