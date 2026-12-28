from django.http import JsonResponse
from django.urls import path, re_path
from deploy_run import run_deploy
from audit_config import audit_config
from reconcile_artifact import reconcile_artifact
from enrich_roster import enrich_roster
from publish_roster import publish_roster
from export_summary import export_summary
from validate_threshold import validate_threshold


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^run_deploy$", run_deploy, name="run_deploy"),
    re_path(r"^audit_config$", audit_config, name="audit_config"),
    re_path(r"^reconcile_artifact$", reconcile_artifact, name="reconcile_artifact"),
    re_path(r"^enrich_roster$", enrich_roster, name="enrich_roster"),
    re_path(r"^publish_roster$", publish_roster, name="publish_roster"),
    re_path(r"^export_summary$", export_summary, name="export_summary"),
    re_path(r"^validate_threshold$", validate_threshold, name="validate_threshold"),
]
