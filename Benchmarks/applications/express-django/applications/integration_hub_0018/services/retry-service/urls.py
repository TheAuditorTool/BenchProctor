from django.http import JsonResponse
from django.urls import path, re_path
from retry_queue import queue_retry
from collect_window import collect_window
from fetch_snapshot import fetch_snapshot
from enrich_config import enrich_config
from resolve_profile import resolve_profile
from prune_connector import prune_connector
from load_report import load_report


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^queue_retry$", queue_retry, name="queue_retry"),
    re_path(r"^collect_window/(?P<path_param>.+)$", collect_window, name="collect_window"),
    re_path(r"^fetch_snapshot$", fetch_snapshot, name="fetch_snapshot"),
    re_path(r"^enrich_config$", enrich_config, name="enrich_config"),
    re_path(r"^resolve_profile$", resolve_profile, name="resolve_profile"),
    re_path(r"^prune_connector$", prune_connector, name="prune_connector"),
    re_path(r"^load_report$", load_report, name="load_report"),
]
