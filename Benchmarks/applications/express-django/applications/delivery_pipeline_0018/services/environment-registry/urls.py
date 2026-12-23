from django.http import JsonResponse
from django.urls import path, re_path
from environment_register import register_environment
from archive_bundle import archive_bundle
from validate_threshold import validate_threshold
from export_release import export_release
from normalize_summary import normalize_summary
from normalize_profile import normalize_profile
from load_snapshot import load_snapshot


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^register_environment$", register_environment, name="register_environment"),
    re_path(r"^archive_bundle$", archive_bundle, name="archive_bundle"),
    re_path(r"^validate_threshold$", validate_threshold, name="validate_threshold"),
    re_path(r"^export_release$", export_release, name="export_release"),
    re_path(r"^normalize_summary$", normalize_summary, name="normalize_summary"),
    re_path(r"^normalize_profile$", normalize_profile, name="normalize_profile"),
    re_path(r"^load_snapshot$", load_snapshot, name="load_snapshot"),
]
