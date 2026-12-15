from django.http import JsonResponse
from django.urls import include, path
import screening_run
import resolve_manifest
import compact_receipt
import compact_summary
import prune_roster
import rotate_screening
import fetch_roster
import format_decision


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("run_screening", screening_run.run_screening)])),
    path("", include([path("resolve_manifest", resolve_manifest.resolve_manifest)])),
    path("", include([path("compact_receipt", compact_receipt.compact_receipt)])),
    path("", include([path("compact_summary", compact_summary.compact_summary)])),
    path("", include([path("prune_roster", prune_roster.prune_roster)])),
    path("", include([path("rotate_screening", rotate_screening.rotate_screening)])),
    path("", include([path("fetch_roster/<path:path_param>", fetch_roster.fetch_roster)])),
    path("", include([path("format_decision", format_decision.format_decision)])),
]
