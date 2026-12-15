from django.http import JsonResponse
from django.urls import path
from webhook_accept import accept_webhook
from render_mapping import render_mapping
from audit_window import audit_window
from annotate_schedule import annotate_schedule
from collect_mapping import collect_mapping
from fetch_bundle import fetch_bundle
from enrich_receipt import enrich_receipt


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("accept_webhook", accept_webhook),
    path("render_mapping", render_mapping),
    path("audit_window", audit_window),
    path("annotate_schedule", annotate_schedule),
    path("collect_mapping", collect_mapping),
    path("fetch_bundle", fetch_bundle),
    path("enrich_receipt", enrich_receipt),
]
