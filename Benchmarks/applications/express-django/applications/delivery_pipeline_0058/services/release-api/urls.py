from django.http import JsonResponse
from django.urls import path
from release_cut import cut_release
from fetch_batch import fetch_batch
from collect_batch import collect_batch
from resolve_summary import resolve_summary
from archive_digest import archive_digest
from resolve_batch import resolve_batch
from verify_report import verify_report


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("cut_release", cut_release),
    path("fetch_batch", fetch_batch),
    path("collect_batch", collect_batch),
    path("resolve_summary", resolve_summary),
    path("archive_digest", archive_digest),
    path("resolve_batch", resolve_batch),
    path("verify_report", verify_report),
]
