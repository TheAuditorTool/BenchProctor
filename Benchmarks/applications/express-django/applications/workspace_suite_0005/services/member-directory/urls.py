from django.http import JsonResponse
from django.urls import path
from member_invite import invite_member
from fetch_checkpoint import fetch_checkpoint
from summarize_index import summarize_index
from normalize_config import normalize_config
from render_window import render_window
from enrich_membership import enrich_membership
from publish_checkpoint import publish_checkpoint
from prune_window import prune_window


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("invite_member", invite_member),
    path("fetch_checkpoint", fetch_checkpoint),
    path("summarize_index", summarize_index),
    path("normalize_config", normalize_config),
    path("render_window", render_window),
    path("enrich_membership/<path_param>", enrich_membership),
    path("publish_checkpoint", publish_checkpoint),
    path("prune_window", prune_window),
]
