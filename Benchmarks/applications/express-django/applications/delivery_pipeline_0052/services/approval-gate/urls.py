from django.http import JsonResponse
from django.urls import path
from approval_request import request_approval
from publish_roster import publish_roster
from validate_release import validate_release
from export_profile import export_profile
from compact_manifest import compact_manifest
from resolve_record import resolve_record
from prune_digest import prune_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("request_approval", request_approval),
    path("publish_roster", publish_roster),
    path("validate_release", validate_release),
    path("export_profile", export_profile),
    path("compact_manifest", compact_manifest),
    path("resolve_record", resolve_record),
    path("prune_digest", prune_digest),
]
