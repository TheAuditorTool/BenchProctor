from django.http import JsonResponse
from django.urls import include, path
import sla_check
import rotate_roster
import render_roster
import enrich_schedule
import publish_index
import merge_profile
import summarize_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("check_sla", sla_check.check_sla)])),
    path("", include([path("rotate_roster", rotate_roster.rotate_roster)])),
    path("", include([path("render_roster", render_roster.render_roster)])),
    path("", include([path("enrich_schedule", enrich_schedule.enrich_schedule)])),
    path("", include([path("publish_index", publish_index.publish_index)])),
    path("", include([path("merge_profile", merge_profile.merge_profile)])),
    path("", include([path("summarize_config", summarize_config.summarize_config)])),
]
