from django.http import JsonResponse
from django.urls import path
from bounce_record import record_bounce
from prune_digest import prune_digest
from fetch_bundle import fetch_bundle
from summarize_record import summarize_record
from enrich_header import enrich_header
from annotate_ledger import annotate_ledger
from fetch_schedule import fetch_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("record_bounce", record_bounce),
    path("prune_digest", prune_digest),
    path("fetch_bundle", fetch_bundle),
    path("summarize_record", summarize_record),
    path("enrich_header", enrich_header),
    path("annotate_ledger", annotate_ledger),
    path("fetch_schedule", fetch_schedule),
]
