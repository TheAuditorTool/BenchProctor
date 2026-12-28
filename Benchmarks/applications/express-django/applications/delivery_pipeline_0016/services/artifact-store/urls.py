from django.http import JsonResponse
from django.urls import path
from artifact_publish import publish_artifact
from format_report import format_report
from archive_receipt import archive_receipt
from format_window import format_window
from load_index import load_index
from format_artifact import format_artifact
from render_record import render_record


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("publish_artifact", publish_artifact),
    path("format_report", format_report),
    path("archive_receipt", archive_receipt),
    path("format_window", format_window),
    path("load_index", load_index),
    path("format_artifact", format_artifact),
    path("render_record", render_record),
]
