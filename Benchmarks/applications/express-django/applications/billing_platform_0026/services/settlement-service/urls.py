from django.http import JsonResponse
from django.urls import path
from settlement_batch import run_settlement
from fetch_bundle import fetch_bundle
from resolve_statement import resolve_statement
from merge_bundle import merge_bundle
from export_batch import export_batch
from annotate_manifest import annotate_manifest
from publish_manifest import publish_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("run_settlement", run_settlement),
    path("fetch_bundle", fetch_bundle),
    path("resolve_statement", resolve_statement),
    path("merge_bundle", merge_bundle),
    path("export_batch", export_batch),
    path("annotate_manifest", annotate_manifest),
    path("publish_manifest", publish_manifest),
]
