from django.http import JsonResponse
from django.urls import path
from share_grant import grant_share
from render_workspace import render_workspace
from render_threshold import render_threshold
from summarize_record import summarize_record
from compact_record import compact_record
from archive_roster import archive_roster
from collect_index import collect_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("grant_share", grant_share),
    path("render_workspace", render_workspace),
    path("render_threshold", render_threshold),
    path("summarize_record/<path_param>", summarize_record),
    path("compact_record", compact_record),
    path("archive_roster", archive_roster),
    path("collect_index", collect_index),
]
