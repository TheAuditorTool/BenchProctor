from django.http import JsonResponse
from django.urls import path
from asset_upload import upload_asset
from prune_record import prune_record
from collect_record import collect_record
from compact_schedule import compact_schedule
from load_index import load_index
from resolve_schedule import resolve_schedule
from format_snapshot import format_snapshot


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("upload_asset", upload_asset),
    path("prune_record", prune_record),
    path("collect_record", collect_record),
    path("compact_schedule", compact_schedule),
    path("load_index", load_index),
    path("resolve_schedule", resolve_schedule),
    path("format_snapshot", format_snapshot),
]
