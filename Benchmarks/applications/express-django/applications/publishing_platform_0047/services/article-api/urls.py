from django.http import JsonResponse
from django.urls import path, re_path
from article_draft import draft_article
from format_policy import format_policy
from merge_article import merge_article
from publish_schedule import publish_schedule
from export_threshold import export_threshold
from summarize_report import summarize_report
from build_profile import build_profile
from normalize_checkpoint import normalize_checkpoint


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^draft_article$", draft_article, name="draft_article"),
    re_path(r"^format_policy$", format_policy, name="format_policy"),
    re_path(r"^merge_article$", merge_article, name="merge_article"),
    re_path(r"^publish_schedule$", publish_schedule, name="publish_schedule"),
    re_path(r"^export_threshold$", export_threshold, name="export_threshold"),
    re_path(r"^summarize_report$", summarize_report, name="summarize_report"),
    re_path(r"^build_profile$", build_profile, name="build_profile"),
    re_path(r"^normalize_checkpoint$", normalize_checkpoint, name="normalize_checkpoint"),
]
