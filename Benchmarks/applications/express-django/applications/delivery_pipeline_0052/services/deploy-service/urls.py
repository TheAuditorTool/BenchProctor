from django.http import JsonResponse
from django.urls import path
from deploy_run import run_deploy
from render_report import render_report
from audit_checkpoint import audit_checkpoint
from export_index import export_index
from enrich_approval import enrich_approval
from merge_digest import merge_digest
from annotate_profile import annotate_profile


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("run_deploy", run_deploy),
    path("render_report", render_report),
    path("audit_checkpoint", audit_checkpoint),
    path("export_index", export_index),
    path("enrich_approval", enrich_approval),
    path("merge_digest", merge_digest),
    path("annotate_profile", annotate_profile),
]
