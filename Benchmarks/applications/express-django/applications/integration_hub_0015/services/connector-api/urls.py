from django.http import JsonResponse
from django.urls import path
from connector_invoke import invoke_connector
from collect_snapshot import collect_snapshot
from load_header import load_header
from rotate_threshold import rotate_threshold
from verify_window import verify_window
from reconcile_schedule import reconcile_schedule
from annotate_policy import annotate_policy
from merge_profile import merge_profile


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("invoke_connector", invoke_connector),
    path("collect_snapshot", collect_snapshot),
    path("load_header", load_header),
    path("rotate_threshold", rotate_threshold),
    path("verify_window", verify_window),
    path("reconcile_schedule", reconcile_schedule),
    path("annotate_policy", annotate_policy),
    path("merge_profile", merge_profile),
]
