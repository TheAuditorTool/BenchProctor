from django.http import JsonResponse
from django.urls import path
from field_mapping import map_field
from format_webhook import format_webhook
from fetch_receipt import fetch_receipt
from load_snapshot import load_snapshot
from reconcile_record import reconcile_record
from enrich_webhook import enrich_webhook
from format_connector import format_connector


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("map_field", map_field),
    path("format_webhook", format_webhook),
    path("fetch_receipt", fetch_receipt),
    path("load_snapshot", load_snapshot),
    path("reconcile_record", reconcile_record),
    path("enrich_webhook", enrich_webhook),
    path("format_connector", format_connector),
]
