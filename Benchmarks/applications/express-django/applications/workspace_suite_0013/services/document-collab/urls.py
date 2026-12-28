from django.http import JsonResponse
from django.urls import path, re_path
from document_edit import edit_document
from normalize_ledger import normalize_ledger
from fetch_membership import fetch_membership
from format_roster import format_roster
from prune_snapshot import prune_snapshot
from annotate_record import annotate_record
from prune_profile import prune_profile


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^edit_document$", edit_document, name="edit_document"),
    re_path(r"^normalize_ledger$", normalize_ledger, name="normalize_ledger"),
    re_path(r"^fetch_membership$", fetch_membership, name="fetch_membership"),
    re_path(r"^format_roster$", format_roster, name="format_roster"),
    re_path(r"^prune_snapshot$", prune_snapshot, name="prune_snapshot"),
    re_path(r"^annotate_record$", annotate_record, name="annotate_record"),
    re_path(r"^prune_profile$", prune_profile, name="prune_profile"),
]
