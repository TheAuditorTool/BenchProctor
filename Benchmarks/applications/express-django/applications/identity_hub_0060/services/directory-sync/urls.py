from django.http import JsonResponse
from django.urls import path
from directory_sync import sync_directory
from fetch_summary import fetch_summary
from build_checkpoint import build_checkpoint
from resolve_threshold import resolve_threshold
from verify_device import verify_device
from collect_ledger import collect_ledger
from build_report import build_report


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("sync_directory", sync_directory),
    path("fetch_summary", fetch_summary),
    path("build_checkpoint", build_checkpoint),
    path("resolve_threshold", resolve_threshold),
    path("verify_device", verify_device),
    path("collect_ledger", collect_ledger),
    path("build_report", build_report),
]
