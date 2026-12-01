from django.http import JsonResponse
from django.urls import path
from reservation_hold import hold_reservation
from enrich_header import enrich_header
from collect_supplier import collect_supplier
from fetch_stock import fetch_stock
from collect_roster import collect_roster
from format_digest import format_digest
from archive_manifest import archive_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("hold_reservation", hold_reservation),
    path("enrich_header", enrich_header),
    path("collect_supplier", collect_supplier),
    path("fetch_stock", fetch_stock),
    path("collect_roster", collect_roster),
    path("format_digest", format_digest),
    path("archive_manifest", archive_manifest),
]
