from django.http import JsonResponse
from django.urls import path
from retry_queue import queue_retry
from resolve_header import resolve_header
from annotate_connector import annotate_connector
from annotate_report import annotate_report
from resolve_record import resolve_record
from compact_checkpoint import compact_checkpoint
from merge_ledger import merge_ledger


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("queue_retry", queue_retry),
    path("resolve_header", resolve_header),
    path("annotate_connector", annotate_connector),
    path("annotate_report", annotate_report),
    path("resolve_record", resolve_record),
    path("compact_checkpoint", compact_checkpoint),
    path("merge_ledger", merge_ledger),
]
