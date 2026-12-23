from django.http import JsonResponse
from django.urls import path, re_path
from log_ship import ship_log
from export_report import export_report
from resolve_trace import resolve_trace
from compact_index import compact_index
from archive_header import archive_header
from summarize_sample import summarize_sample
from annotate_schedule import annotate_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^ship_log$", ship_log, name="ship_log"),
    re_path(r"^export_report$", export_report, name="export_report"),
    re_path(r"^resolve_trace$", resolve_trace, name="resolve_trace"),
    re_path(r"^compact_index$", compact_index, name="compact_index"),
    re_path(r"^archive_header$", archive_header, name="archive_header"),
    re_path(r"^summarize_sample$", summarize_sample, name="summarize_sample"),
    re_path(r"^annotate_schedule$", annotate_schedule, name="annotate_schedule"),
]
