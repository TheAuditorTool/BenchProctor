from django.http import JsonResponse
from django.urls import path, re_path
from publish_schedule import schedule_publication
from merge_roster import merge_roster
from render_receipt import render_receipt
from enrich_threshold import enrich_threshold
from collect_policy import collect_policy
from format_batch import format_batch
from render_checkpoint import render_checkpoint


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^schedule_publication$", schedule_publication, name="schedule_publication"),
    re_path(r"^merge_roster$", merge_roster, name="merge_roster"),
    re_path(r"^render_receipt$", render_receipt, name="render_receipt"),
    re_path(r"^enrich_threshold$", enrich_threshold, name="enrich_threshold"),
    re_path(r"^collect_policy$", collect_policy, name="collect_policy"),
    re_path(r"^format_batch$", format_batch, name="format_batch"),
    re_path(r"^render_checkpoint$", render_checkpoint, name="render_checkpoint"),
]
