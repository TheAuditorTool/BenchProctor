from django.http import JsonResponse
from django.urls import path
from quota_enforce import enforce_quota
from normalize_roster import normalize_roster
from archive_flag import archive_flag
from verify_profile import verify_profile
from validate_batch import validate_batch
from resolve_snapshot import resolve_snapshot
from prune_header import prune_header
from merge_flag import merge_flag


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("enforce_quota", enforce_quota),
    path("normalize_roster", normalize_roster),
    path("archive_flag", archive_flag),
    path("verify_profile", verify_profile),
    path("validate_batch", validate_batch),
    path("resolve_snapshot", resolve_snapshot),
    path("prune_header", prune_header),
    path("merge_flag", merge_flag),
]
