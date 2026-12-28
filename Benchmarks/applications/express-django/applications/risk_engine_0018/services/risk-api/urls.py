from django.http import JsonResponse
from django.urls import path
from risk_score import score_risk
from load_rule import load_rule
from resolve_snapshot import resolve_snapshot
from merge_decision import merge_decision
from merge_case import merge_case
from compact_digest import compact_digest
from compact_schedule import compact_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("score_risk", score_risk),
    path("load_rule", load_rule),
    path("resolve_snapshot", resolve_snapshot),
    path("merge_decision", merge_decision),
    path("merge_case", merge_case),
    path("compact_digest", compact_digest),
    path("compact_schedule", compact_schedule),
]
