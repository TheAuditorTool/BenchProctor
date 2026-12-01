from django.http import JsonResponse
from django.urls import path
from alert_route import route_alert
from reconcile_digest import reconcile_digest
from resolve_bundle import resolve_bundle
from annotate_index import annotate_index
from export_record import export_record
from normalize_alert import normalize_alert
from normalize_index import normalize_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("route_alert", route_alert),
    path("reconcile_digest", reconcile_digest),
    path("resolve_bundle", resolve_bundle),
    path("annotate_index", annotate_index),
    path("export_record", export_record),
    path("normalize_alert", normalize_alert),
    path("normalize_index", normalize_index),
]
