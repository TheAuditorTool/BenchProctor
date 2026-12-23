from django.http import JsonResponse
from django.urls import path
from archive_store import store_archive
from format_schedule import format_schedule
from publish_window import publish_window
from publish_schedule import publish_schedule
from prune_digest import prune_digest
from load_checkpoint import load_checkpoint
from summarize_snapshot import summarize_snapshot


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("store_archive", store_archive),
    path("format_schedule", format_schedule),
    path("publish_window", publish_window),
    path("publish_schedule", publish_schedule),
    path("prune_digest", prune_digest),
    path("load_checkpoint", load_checkpoint),
    path("summarize_snapshot", summarize_snapshot),
]
