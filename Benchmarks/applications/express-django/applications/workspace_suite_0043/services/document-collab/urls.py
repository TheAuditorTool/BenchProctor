from django.http import JsonResponse
from django.urls import path, re_path
from document_edit import edit_document
from verify_window import verify_window
from reconcile_ledger import reconcile_ledger
from prune_summary import prune_summary
from build_manifest import build_manifest
from collect_record import collect_record
from normalize_report import normalize_report
from normalize_ledger import normalize_ledger


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^edit_document$", edit_document, name="edit_document"),
    re_path(r"^verify_window$", verify_window, name="verify_window"),
    re_path(r"^reconcile_ledger$", reconcile_ledger, name="reconcile_ledger"),
    re_path(r"^prune_summary$", prune_summary, name="prune_summary"),
    re_path(r"^build_manifest$", build_manifest, name="build_manifest"),
    re_path(r"^collect_record$", collect_record, name="collect_record"),
    re_path(r"^normalize_report$", normalize_report, name="normalize_report"),
    re_path(r"^normalize_ledger$", normalize_ledger, name="normalize_ledger"),
]
