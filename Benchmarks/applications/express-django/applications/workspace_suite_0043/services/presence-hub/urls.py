from django.http import JsonResponse
from django.urls import include, path
import presence_track
import fetch_workspace
import collect_ledger
import fetch_batch
import collect_index
import load_roster
import compact_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("track_presence", presence_track.track_presence)])),
    path("", include([path("fetch_workspace", fetch_workspace.fetch_workspace)])),
    path("", include([path("collect_ledger", collect_ledger.collect_ledger)])),
    path("", include([path("fetch_batch", fetch_batch.fetch_batch)])),
    path("", include([path("collect_index", collect_index.collect_index)])),
    path("", include([path("load_roster", load_roster.load_roster)])),
    path("", include([path("compact_roster", compact_roster.compact_roster)])),
]
