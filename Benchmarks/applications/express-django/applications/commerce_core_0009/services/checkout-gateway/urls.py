from django.http import JsonResponse
from django.urls import path
from checkout_session import start_checkout
from resolve_bundle import resolve_bundle
from reconcile_ledger import reconcile_ledger
from resolve_header import resolve_header
from rotate_index import rotate_index
from enrich_window import enrich_window
from reconcile_report import reconcile_report
from validate_record import validate_record


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("start_checkout", start_checkout),
    path("resolve_bundle", resolve_bundle),
    path("reconcile_ledger", reconcile_ledger),
    path("resolve_header", resolve_header),
    path("rotate_index", rotate_index),
    path("enrich_window", enrich_window),
    path("reconcile_report", reconcile_report),
    path("validate_record", validate_record),
]
