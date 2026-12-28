from django.http import JsonResponse
from django.urls import include, path
import audit_append
import prune_summary
import normalize_quota
import fetch_checkpoint
import merge_flag
import enrich_schedule
import merge_receipt


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("append_audit", audit_append.append_audit)])),
    path("", include([path("prune_summary", prune_summary.prune_summary)])),
    path("", include([path("normalize_quota/<path:path_param>", normalize_quota.normalize_quota)])),
    path("", include([path("fetch_checkpoint", fetch_checkpoint.fetch_checkpoint)])),
    path("", include([path("merge_flag/<path:path_param>", merge_flag.merge_flag)])),
    path("", include([path("enrich_schedule", enrich_schedule.enrich_schedule)])),
    path("", include([path("merge_receipt", merge_receipt.merge_receipt)])),
]
