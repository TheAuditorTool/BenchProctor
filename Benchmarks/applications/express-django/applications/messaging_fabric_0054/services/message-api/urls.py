from django.http import JsonResponse
from django.urls import path
from message_publish import publish_message
from enrich_delivery import enrich_delivery
from render_subscription import render_subscription
from reconcile_manifest import reconcile_manifest
from resolve_report import resolve_report
from resolve_manifest import resolve_manifest
from prune_threshold import prune_threshold


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("publish_message", publish_message),
    path("enrich_delivery", enrich_delivery),
    path("render_subscription", render_subscription),
    path("reconcile_manifest", reconcile_manifest),
    path("resolve_report", resolve_report),
    path("resolve_manifest", resolve_manifest),
    path("prune_threshold", prune_threshold),
]
