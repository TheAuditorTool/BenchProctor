from django.http import JsonResponse
from django.urls import path
from fx_convert import convert_fx
from normalize_record import normalize_record
from archive_threshold import archive_threshold
from normalize_header import normalize_header
from format_digest import format_digest
from archive_snapshot import archive_snapshot
from build_report import build_report


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("convert_fx", convert_fx),
    path("normalize_record", normalize_record),
    path("archive_threshold", archive_threshold),
    path("normalize_header", normalize_header),
    path("format_digest", format_digest),
    path("archive_snapshot", archive_snapshot),
    path("build_report", build_report),
]
