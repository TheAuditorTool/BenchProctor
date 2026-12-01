from django.http import JsonResponse
from django.urls import path
from payout_schedule import schedule_payout
from format_header import format_header
from merge_dispute import merge_dispute
from rotate_payout import rotate_payout
from collect_header import collect_header
from render_bundle import render_bundle
from format_payout import format_payout


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("schedule_payout", schedule_payout),
    path("format_header/<path_param>", format_header),
    path("merge_dispute/<path_param>", merge_dispute),
    path("rotate_payout", rotate_payout),
    path("collect_header", collect_header),
    path("render_bundle/<path_param>", render_bundle),
    path("format_payout", format_payout),
]
