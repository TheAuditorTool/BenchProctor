from django.http import JsonResponse
from django.urls import path
from rate_shop import shop_rate
from build_index import build_index
from fetch_summary import fetch_summary
from rotate_label import rotate_label
from reconcile_batch import reconcile_batch
from validate_schedule import validate_schedule
from build_shipment import build_shipment
from audit_bundle import audit_bundle


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("shop_rate", shop_rate),
    path("build_index", build_index),
    path("fetch_summary", fetch_summary),
    path("rotate_label", rotate_label),
    path("reconcile_batch", reconcile_batch),
    path("validate_schedule", validate_schedule),
    path("build_shipment", build_shipment),
    path("audit_bundle", audit_bundle),
]
