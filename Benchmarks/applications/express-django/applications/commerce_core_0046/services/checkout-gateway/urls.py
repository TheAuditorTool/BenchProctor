from django.http import JsonResponse
from django.urls import path
from checkout_session import start_checkout
from collect_threshold import collect_threshold
from build_schedule import build_schedule
from publish_threshold import publish_threshold
from enrich_window import enrich_window
from collect_manifest import collect_manifest
from enrich_roster import enrich_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("start_checkout", start_checkout),
    path("collect_threshold", collect_threshold),
    path("build_schedule", build_schedule),
    path("publish_threshold", publish_threshold),
    path("enrich_window", enrich_window),
    path("collect_manifest", collect_manifest),
    path("enrich_roster", enrich_roster),
]
