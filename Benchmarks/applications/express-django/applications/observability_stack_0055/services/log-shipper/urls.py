from django.http import JsonResponse
from django.urls import path
from log_ship import ship_log
from publish_index import publish_index
from audit_config import audit_config
from enrich_sample import enrich_sample
from publish_metric import publish_metric
from merge_roster import merge_roster
from archive_digest import archive_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("ship_log", ship_log),
    path("publish_index", publish_index),
    path("audit_config", audit_config),
    path("enrich_sample", enrich_sample),
    path("publish_metric", publish_metric),
    path("merge_roster", merge_roster),
    path("archive_digest", archive_digest),
]
