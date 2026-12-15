from django.http import JsonResponse
from django.urls import include, path
import editorial_review
import format_taxonomy
import summarize_article
import load_checkpoint
import resolve_report
import resolve_revision
import render_threshold


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("review_editorial", editorial_review.review_editorial)])),
    path("", include([path("format_taxonomy", format_taxonomy.format_taxonomy)])),
    path("", include([path("summarize_article", summarize_article.summarize_article)])),
    path("", include([path("load_checkpoint", load_checkpoint.load_checkpoint)])),
    path("", include([path("resolve_report", resolve_report.resolve_report)])),
    path("", include([path("resolve_revision", resolve_revision.resolve_revision)])),
    path("", include([path("render_threshold", render_threshold.render_threshold)])),
]
