from django.http import JsonResponse
from django.urls import path
from partner_register import register_partner
from build_snapshot import build_snapshot
from load_manifest import load_manifest
from summarize_webhook import summarize_webhook
from normalize_policy import normalize_policy
from summarize_checkpoint import summarize_checkpoint
from compact_checkpoint import compact_checkpoint


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("register_partner", register_partner),
    path("build_snapshot", build_snapshot),
    path("load_manifest", load_manifest),
    path("summarize_webhook", summarize_webhook),
    path("normalize_policy/<path_param>", normalize_policy),
    path("summarize_checkpoint", summarize_checkpoint),
    path("compact_checkpoint", compact_checkpoint),
]
