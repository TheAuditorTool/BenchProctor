from django.http import JsonResponse
from django.urls import path, re_path
from quota_enforce import enforce_quota
from reconcile_checkpoint import reconcile_checkpoint
from resolve_checkpoint import resolve_checkpoint
from validate_profile import validate_profile
from enrich_header import enrich_header
from compact_manifest import compact_manifest
from normalize_receipt import normalize_receipt


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^enforce_quota$", enforce_quota, name="enforce_quota"),
    re_path(r"^reconcile_checkpoint/(?P<path_param>.+)$", reconcile_checkpoint, name="reconcile_checkpoint"),
    re_path(r"^resolve_checkpoint$", resolve_checkpoint, name="resolve_checkpoint"),
    re_path(r"^validate_profile$", validate_profile, name="validate_profile"),
    re_path(r"^enrich_header/(?P<path_param>.+)$", enrich_header, name="enrich_header"),
    re_path(r"^compact_manifest$", compact_manifest, name="compact_manifest"),
    re_path(r"^normalize_receipt$", normalize_receipt, name="normalize_receipt"),
]
