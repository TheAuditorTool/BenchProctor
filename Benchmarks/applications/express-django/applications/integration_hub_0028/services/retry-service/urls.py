from django.http import JsonResponse
from django.urls import path
from retry_queue import queue_retry
from compact_digest import compact_digest
from prune_receipt import prune_receipt
from build_record import build_record
from archive_report import archive_report
from resolve_batch import resolve_batch
from archive_window import archive_window


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("queue_retry", queue_retry),
    path("compact_digest", compact_digest),
    path("prune_receipt", prune_receipt),
    path("build_record", build_record),
    path("archive_report/<path_param>", archive_report),
    path("resolve_batch", resolve_batch),
    path("archive_window", archive_window),
]
