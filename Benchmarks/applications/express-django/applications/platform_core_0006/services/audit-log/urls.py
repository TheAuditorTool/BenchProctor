from django.http import JsonResponse
from django.urls import path
from audit_append import append_audit
from reconcile_config import reconcile_config
from load_manifest import load_manifest
from prune_manifest import prune_manifest
from collect_header import collect_header
from fetch_record import fetch_record
from archive_secret import archive_secret


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("append_audit", append_audit),
    path("reconcile_config", reconcile_config),
    path("load_manifest", load_manifest),
    path("prune_manifest", prune_manifest),
    path("collect_header", collect_header),
    path("fetch_record", fetch_record),
    path("archive_secret", archive_secret),
]
