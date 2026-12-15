from django.http import JsonResponse
from django.urls import path, re_path
from changelog_build import build_changelog
from normalize_window import normalize_window
from rotate_report import rotate_report
from annotate_window import annotate_window
from fetch_record import fetch_record
from resolve_roster import resolve_roster
from compact_threshold import compact_threshold


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^build_changelog$", build_changelog, name="build_changelog"),
    re_path(r"^normalize_window$", normalize_window, name="normalize_window"),
    re_path(r"^rotate_report$", rotate_report, name="rotate_report"),
    re_path(r"^annotate_window$", annotate_window, name="annotate_window"),
    re_path(r"^fetch_record$", fetch_record, name="fetch_record"),
    re_path(r"^resolve_roster$", resolve_roster, name="resolve_roster"),
    re_path(r"^compact_threshold$", compact_threshold, name="compact_threshold"),
]
