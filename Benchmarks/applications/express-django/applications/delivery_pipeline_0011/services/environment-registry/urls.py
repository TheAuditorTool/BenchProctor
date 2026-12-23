from django.http import JsonResponse
from django.urls import path
from environment_register import register_environment
from resolve_snapshot import resolve_snapshot
from prune_roster import prune_roster
from validate_profile import validate_profile
from fetch_approval import fetch_approval
from rotate_receipt import rotate_receipt
from rotate_profile import rotate_profile
from archive_checkpoint import archive_checkpoint


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("register_environment", register_environment),
    path("resolve_snapshot", resolve_snapshot),
    path("prune_roster/<path:path_param>", prune_roster),
    path("validate_profile", validate_profile),
    path("fetch_approval", fetch_approval),
    path("rotate_receipt", rotate_receipt),
    path("rotate_profile", rotate_profile),
    path("archive_checkpoint", archive_checkpoint),
]
