from django.http import JsonResponse
from django.urls import include, path
import sku_lookup
import prune_window
import load_roster
import summarize_ledger
import rotate_summary
import publish_allocation
import verify_digest
import normalize_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("lookup_sku", sku_lookup.lookup_sku)])),
    path("", include([path("prune_window", prune_window.prune_window)])),
    path("", include([path("load_roster", load_roster.load_roster)])),
    path("", include([path("summarize_ledger", summarize_ledger.summarize_ledger)])),
    path("", include([path("rotate_summary", rotate_summary.rotate_summary)])),
    path("", include([path("publish_allocation/<path:path_param>", publish_allocation.publish_allocation)])),
    path("", include([path("verify_digest", verify_digest.verify_digest)])),
    path("", include([path("normalize_summary", normalize_summary.normalize_summary)])),
]
