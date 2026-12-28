from django.http import JsonResponse
from django.urls import path
from statement_build import build_statement
from format_summary import format_summary
from load_checkpoint import load_checkpoint
from annotate_summary import annotate_summary
from enrich_snapshot import enrich_snapshot
from audit_window import audit_window
from verify_statement import verify_statement


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("build_statement", build_statement),
    path("format_summary", format_summary),
    path("load_checkpoint", load_checkpoint),
    path("annotate_summary", annotate_summary),
    path("enrich_snapshot", enrich_snapshot),
    path("audit_window", audit_window),
    path("verify_statement", verify_statement),
]
