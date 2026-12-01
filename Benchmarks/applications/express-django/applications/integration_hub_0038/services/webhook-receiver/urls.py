from django.http import JsonResponse
from django.urls import path
from webhook_accept import accept_webhook
from normalize_webhook import normalize_webhook
from audit_roster import audit_roster
from reconcile_profile import reconcile_profile
from format_manifest import format_manifest
from summarize_header import summarize_header
from summarize_policy import summarize_policy


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("accept_webhook", accept_webhook),
    path("normalize_webhook", normalize_webhook),
    path("audit_roster", audit_roster),
    path("reconcile_profile", reconcile_profile),
    path("format_manifest", format_manifest),
    path("summarize_header", summarize_header),
    path("summarize_policy", summarize_policy),
]
