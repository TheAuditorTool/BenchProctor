from django.http import JsonResponse
from django.urls import path
from sku_lookup import lookup_sku
from validate_bundle import validate_bundle
from fetch_manifest import fetch_manifest
from enrich_batch import enrich_batch
from compact_summary import compact_summary
from export_schedule import export_schedule
from publish_schedule import publish_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("lookup_sku", lookup_sku),
    path("validate_bundle", validate_bundle),
    path("fetch_manifest", fetch_manifest),
    path("enrich_batch", enrich_batch),
    path("compact_summary", compact_summary),
    path("export_schedule", export_schedule),
    path("publish_schedule", publish_schedule),
]
