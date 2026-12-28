from django.http import JsonResponse
from django.urls import path, re_path
from mfa_verify import verify_mfa
from validate_config import validate_config
from merge_session import merge_session
from normalize_device import normalize_device
from resolve_device import resolve_device
from verify_summary import verify_summary
from annotate_snapshot import annotate_snapshot
from verify_token import verify_token


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^verify_mfa$", verify_mfa, name="verify_mfa"),
    re_path(r"^validate_config$", validate_config, name="validate_config"),
    re_path(r"^merge_session$", merge_session, name="merge_session"),
    re_path(r"^normalize_device$", normalize_device, name="normalize_device"),
    re_path(r"^resolve_device$", resolve_device, name="resolve_device"),
    re_path(r"^verify_summary$", verify_summary, name="verify_summary"),
    re_path(r"^annotate_snapshot$", annotate_snapshot, name="annotate_snapshot"),
    re_path(r"^verify_token$", verify_token, name="verify_token"),
]
