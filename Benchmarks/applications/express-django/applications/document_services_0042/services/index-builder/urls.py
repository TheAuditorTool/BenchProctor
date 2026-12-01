from django.http import JsonResponse
from django.urls import path
from search_index import index_document
from prune_digest import prune_digest
from audit_roster import audit_roster
from reconcile_manifest import reconcile_manifest
from format_config import format_config
from fetch_ledger import fetch_ledger
from format_report import format_report


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("index_document", index_document),
    path("prune_digest", prune_digest),
    path("audit_roster/<path_param>", audit_roster),
    path("reconcile_manifest/<path_param>", reconcile_manifest),
    path("format_config", format_config),
    path("fetch_ledger", fetch_ledger),
    path("format_report", format_report),
]
