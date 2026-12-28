from django.http import JsonResponse
from django.urls import include, path
import caption_extract
import normalize_checkpoint
import annotate_profile
import compact_summary
import compact_snapshot
import compact_policy
import annotate_receipt
import merge_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("extract_caption", caption_extract.extract_caption)])),
    path("", include([path("normalize_checkpoint", normalize_checkpoint.normalize_checkpoint)])),
    path("", include([path("annotate_profile", annotate_profile.annotate_profile)])),
    path("", include([path("compact_summary", compact_summary.compact_summary)])),
    path("", include([path("compact_snapshot", compact_snapshot.compact_snapshot)])),
    path("", include([path("compact_policy", compact_policy.compact_policy)])),
    path("", include([path("annotate_receipt", annotate_receipt.annotate_receipt)])),
    path("", include([path("merge_summary", merge_summary.merge_summary)])),
]
