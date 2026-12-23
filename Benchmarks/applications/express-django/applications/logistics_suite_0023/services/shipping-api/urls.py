from django.http import JsonResponse
from django.urls import path
from shipment_quote import quote_shipment
from resolve_digest import resolve_digest
from format_label import format_label
from enrich_carrier import enrich_carrier
from audit_digest import audit_digest
from compact_summary import compact_summary
from annotate_roster import annotate_roster
from enrich_config import enrich_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("quote_shipment", quote_shipment),
    path("resolve_digest", resolve_digest),
    path("format_label", format_label),
    path("enrich_carrier", enrich_carrier),
    path("audit_digest", audit_digest),
    path("compact_summary", compact_summary),
    path("annotate_roster", annotate_roster),
    path("enrich_config", enrich_config),
]
