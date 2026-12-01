from django.http import JsonResponse
from django.urls import path
from payment_capture import capture_payment
from normalize_snapshot import normalize_snapshot
from verify_config import verify_config
from validate_config import validate_config
from audit_header import audit_header
from render_charge import render_charge
from compact_dunning import compact_dunning


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("capture_payment", capture_payment),
    path("normalize_snapshot", normalize_snapshot),
    path("verify_config", verify_config),
    path("validate_config", validate_config),
    path("audit_header", audit_header),
    path("render_charge", render_charge),
    path("compact_dunning", compact_dunning),
]
