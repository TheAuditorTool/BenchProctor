from django.http import JsonResponse
from django.urls import path
from archive_store import store_archive
from prune_checkpoint import prune_checkpoint
from publish_window import publish_window
from normalize_report import normalize_report
from verify_roster import verify_roster
from enrich_index import enrich_index
from fetch_batch import fetch_batch


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("store_archive", store_archive),
    path("prune_checkpoint", prune_checkpoint),
    path("publish_window", publish_window),
    path("normalize_report", normalize_report),
    path("verify_roster", verify_roster),
    path("enrich_index", enrich_index),
    path("fetch_batch/<path_param>", fetch_batch),
]
