from django.http import JsonResponse
from django.urls import path
from environment_register import register_environment
from export_approval import export_approval
from render_approval import render_approval
from render_window import render_window
from verify_snapshot import verify_snapshot
from annotate_policy import annotate_policy
from normalize_window import normalize_window


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("register_environment", register_environment),
    path("export_approval", export_approval),
    path("render_approval", render_approval),
    path("render_window", render_window),
    path("verify_snapshot", verify_snapshot),
    path("annotate_policy", annotate_policy),
    path("normalize_window", normalize_window),
]
