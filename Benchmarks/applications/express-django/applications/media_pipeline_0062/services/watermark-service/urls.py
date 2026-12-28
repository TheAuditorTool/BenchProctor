from django.http import JsonResponse
from django.urls import path
from watermark_apply import apply_watermark
from resolve_bundle import resolve_bundle
from summarize_threshold import summarize_threshold
from summarize_checkpoint import summarize_checkpoint
from rotate_bundle import rotate_bundle
from summarize_summary import summarize_summary
from compact_roster import compact_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("apply_watermark", apply_watermark),
    path("resolve_bundle", resolve_bundle),
    path("summarize_threshold", summarize_threshold),
    path("summarize_checkpoint", summarize_checkpoint),
    path("rotate_bundle", rotate_bundle),
    path("summarize_summary/<path:path_param>", summarize_summary),
    path("compact_roster", compact_roster),
]
