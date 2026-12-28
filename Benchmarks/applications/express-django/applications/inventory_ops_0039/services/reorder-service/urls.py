from django.http import JsonResponse
from django.urls import path
from reorder_plan import plan_reorder
from prune_policy import prune_policy
from archive_checkpoint import archive_checkpoint
from compact_profile import compact_profile
from build_supplier import build_supplier
from collect_config import collect_config
from reconcile_checkpoint import reconcile_checkpoint
from archive_report import archive_report


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("plan_reorder", plan_reorder),
    path("prune_policy", prune_policy),
    path("archive_checkpoint", archive_checkpoint),
    path("compact_profile", compact_profile),
    path("build_supplier/<path:path_param>", build_supplier),
    path("collect_config", collect_config),
    path("reconcile_checkpoint", reconcile_checkpoint),
    path("archive_report", archive_report),
]
