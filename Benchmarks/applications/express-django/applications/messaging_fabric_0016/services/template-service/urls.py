from django.http import JsonResponse
from django.urls import include, path
import template_compose
import format_delivery
import reconcile_delivery
import reconcile_header
import prune_receipt
import validate_batch
import verify_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("compose_template", template_compose.compose_template)])),
    path("", include([path("format_delivery", format_delivery.format_delivery)])),
    path("", include([path("reconcile_delivery", reconcile_delivery.reconcile_delivery)])),
    path("", include([path("reconcile_header", reconcile_header.reconcile_header)])),
    path("", include([path("prune_receipt", prune_receipt.prune_receipt)])),
    path("", include([path("validate_batch", validate_batch.validate_batch)])),
    path("", include([path("verify_index", verify_index.verify_index)])),
]
