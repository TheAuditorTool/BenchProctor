from django.http import JsonResponse
from django.urls import path
from member_invite import invite_member
from validate_snapshot import validate_snapshot
from archive_workspace import archive_workspace
from normalize_comment import normalize_comment
from annotate_index import annotate_index
from normalize_window import normalize_window
from enrich_manifest import enrich_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("invite_member", invite_member),
    path("validate_snapshot", validate_snapshot),
    path("archive_workspace", archive_workspace),
    path("normalize_comment", normalize_comment),
    path("annotate_index", annotate_index),
    path("normalize_window/<path_param>", normalize_window),
    path("enrich_manifest", enrich_manifest),
]
