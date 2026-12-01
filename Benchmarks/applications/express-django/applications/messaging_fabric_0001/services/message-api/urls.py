from django.http import JsonResponse
from django.urls import path
from message_publish import publish_message
from render_profile import render_profile
from prune_schedule import prune_schedule
from enrich_checkpoint import enrich_checkpoint
from audit_profile import audit_profile
from validate_schedule import validate_schedule
from export_summary import export_summary
from audit_policy import audit_policy


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("publish_message", publish_message),
    path("render_profile", render_profile),
    path("prune_schedule", prune_schedule),
    path("enrich_checkpoint", enrich_checkpoint),
    path("audit_profile", audit_profile),
    path("validate_schedule", validate_schedule),
    path("export_summary", export_summary),
    path("audit_policy", audit_policy),
]
