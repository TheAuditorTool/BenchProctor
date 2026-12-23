from django.http import JsonResponse
from django.urls import include, path
import knowledge_search
import archive_ledger
import publish_escalation
import validate_schedule
import fetch_summary
import collect_ledger
import enrich_manifest
import normalize_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("search_knowledge", knowledge_search.search_knowledge)])),
    path("", include([path("archive_ledger", archive_ledger.archive_ledger)])),
    path("", include([path("publish_escalation", publish_escalation.publish_escalation)])),
    path("", include([path("validate_schedule", validate_schedule.validate_schedule)])),
    path("", include([path("fetch_summary", fetch_summary.fetch_summary)])),
    path("", include([path("collect_ledger", collect_ledger.collect_ledger)])),
    path("", include([path("enrich_manifest", enrich_manifest.enrich_manifest)])),
    path("", include([path("normalize_manifest/<path:path_param>", normalize_manifest.normalize_manifest)])),
]
