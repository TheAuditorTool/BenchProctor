from django.http import JsonResponse
from django.urls import path
from config_rollout import rollout_config
from format_policy import format_policy
from reconcile_ledger import reconcile_ledger
from format_header import format_header
from build_checkpoint import build_checkpoint
from compact_flag import compact_flag
from archive_batch import archive_batch
from rotate_window import rotate_window


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("rollout_config", rollout_config),
    path("format_policy", format_policy),
    path("reconcile_ledger", reconcile_ledger),
    path("format_header", format_header),
    path("build_checkpoint", build_checkpoint),
    path("compact_flag", compact_flag),
    path("archive_batch", archive_batch),
    path("rotate_window", rotate_window),
]
