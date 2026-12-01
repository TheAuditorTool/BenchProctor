from django.http import JsonResponse
from django.urls import path
from metadata_index import index_metadata
from resolve_asset import resolve_asset
from load_snapshot import load_snapshot
from compact_record import compact_record
from collect_header import collect_header
from merge_receipt import merge_receipt
from verify_receipt import verify_receipt


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("index_metadata", index_metadata),
    path("resolve_asset", resolve_asset),
    path("load_snapshot", load_snapshot),
    path("compact_record", compact_record),
    path("collect_header", collect_header),
    path("merge_receipt", merge_receipt),
    path("verify_receipt", verify_receipt),
]
