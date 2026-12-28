from django.http import JsonResponse
from django.urls import include, path
import syndication_push
import summarize_syndication
import resolve_header
import merge_ledger
import verify_snapshot
import archive_schedule
import annotate_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("push_syndication", syndication_push.push_syndication)])),
    path("", include([path("summarize_syndication", summarize_syndication.summarize_syndication)])),
    path("", include([path("resolve_header", resolve_header.resolve_header)])),
    path("", include([path("merge_ledger", merge_ledger.merge_ledger)])),
    path("", include([path("verify_snapshot", verify_snapshot.verify_snapshot)])),
    path("", include([path("archive_schedule", archive_schedule.archive_schedule)])),
    path("", include([path("annotate_manifest", annotate_manifest.annotate_manifest)])),
]
