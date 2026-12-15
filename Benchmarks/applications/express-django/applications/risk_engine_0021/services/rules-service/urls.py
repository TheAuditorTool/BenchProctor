from django.http import JsonResponse
from django.urls import path
from rule_evaluate import evaluate_rule
from audit_decision import audit_decision
from merge_roster import merge_roster
from annotate_decision import annotate_decision
from fetch_config import fetch_config
from summarize_decision import summarize_decision
from audit_rule import audit_rule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("evaluate_rule", evaluate_rule),
    path("audit_decision", audit_decision),
    path("merge_roster", merge_roster),
    path("annotate_decision", annotate_decision),
    path("fetch_config", fetch_config),
    path("summarize_decision", summarize_decision),
    path("audit_rule", audit_rule),
]
