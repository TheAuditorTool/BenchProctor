from django.http import JsonResponse
from django.urls import path, re_path
from reservation_hold import hold_reservation
from reconcile_snapshot import reconcile_snapshot
from reconcile_window import reconcile_window
from export_report import export_report
from resolve_snapshot import resolve_snapshot
from load_header import load_header
from merge_report import merge_report
from render_policy import render_policy


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^hold_reservation$", hold_reservation, name="hold_reservation"),
    re_path(r"^reconcile_snapshot$", reconcile_snapshot, name="reconcile_snapshot"),
    re_path(r"^reconcile_window$", reconcile_window, name="reconcile_window"),
    re_path(r"^export_report$", export_report, name="export_report"),
    re_path(r"^resolve_snapshot$", resolve_snapshot, name="resolve_snapshot"),
    re_path(r"^load_header$", load_header, name="load_header"),
    re_path(r"^merge_report$", merge_report, name="merge_report"),
    re_path(r"^render_policy$", render_policy, name="render_policy"),
]
