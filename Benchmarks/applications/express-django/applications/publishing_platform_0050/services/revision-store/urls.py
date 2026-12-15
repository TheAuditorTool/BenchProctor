from django.http import JsonResponse
from django.urls import path
from revision_save import save_revision
from audit_snapshot import audit_snapshot
from fetch_schedule import fetch_schedule
from render_manifest import render_manifest
from verify_snapshot import verify_snapshot
from validate_config import validate_config
from collect_manifest import collect_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("save_revision", save_revision),
    path("audit_snapshot", audit_snapshot),
    path("fetch_schedule", fetch_schedule),
    path("render_manifest", render_manifest),
    path("verify_snapshot", verify_snapshot),
    path("validate_config", validate_config),
    path("collect_manifest", collect_manifest),
]
