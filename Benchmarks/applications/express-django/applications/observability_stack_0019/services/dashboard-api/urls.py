from django.http import JsonResponse
from django.urls import path, re_path
from dashboard_query import query_dashboard
from summarize_roster import summarize_roster
from load_checkpoint import load_checkpoint
from build_bundle import build_bundle
from format_summary import format_summary
from audit_threshold import audit_threshold
from render_snapshot import render_snapshot


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^query_dashboard$", query_dashboard, name="query_dashboard"),
    re_path(r"^summarize_roster$", summarize_roster, name="summarize_roster"),
    re_path(r"^load_checkpoint$", load_checkpoint, name="load_checkpoint"),
    re_path(r"^build_bundle$", build_bundle, name="build_bundle"),
    re_path(r"^format_summary$", format_summary, name="format_summary"),
    re_path(r"^audit_threshold$", audit_threshold, name="audit_threshold"),
    re_path(r"^render_snapshot$", render_snapshot, name="render_snapshot"),
]
