from django.http import JsonResponse
from django.urls import path
from connector_invoke import invoke_connector
from summarize_batch import summarize_batch
from validate_manifest import validate_manifest
from normalize_mapping import normalize_mapping
from enrich_roster import enrich_roster
from prune_roster import prune_roster
from merge_header import merge_header
from summarize_webhook import summarize_webhook


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("invoke_connector", invoke_connector),
    path("summarize_batch", summarize_batch),
    path("validate_manifest", validate_manifest),
    path("normalize_mapping", normalize_mapping),
    path("enrich_roster", enrich_roster),
    path("prune_roster", prune_roster),
    path("merge_header", merge_header),
    path("summarize_webhook", summarize_webhook),
]
