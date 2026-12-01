from django.http import JsonResponse
from django.urls import path
from thumbnail_render import render_thumbnail
from render_report import render_report
from normalize_summary import normalize_summary
from format_asset import format_asset
from reconcile_snapshot import reconcile_snapshot
from rotate_receipt import rotate_receipt
from export_summary import export_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("render_thumbnail", render_thumbnail),
    path("render_report", render_report),
    path("normalize_summary", normalize_summary),
    path("format_asset", format_asset),
    path("reconcile_snapshot", reconcile_snapshot),
    path("rotate_receipt", rotate_receipt),
    path("export_summary", export_summary),
]
