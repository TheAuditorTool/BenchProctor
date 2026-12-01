from django.http import JsonResponse
from django.urls import path
from cart_update import update_cart
from compact_bundle import compact_bundle
from enrich_cart import enrich_cart
from verify_checkpoint import verify_checkpoint
from annotate_record import annotate_record
from archive_config import archive_config
from collect_promotion import collect_promotion


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("update_cart", update_cart),
    path("compact_bundle", compact_bundle),
    path("enrich_cart", enrich_cart),
    path("verify_checkpoint", verify_checkpoint),
    path("annotate_record", annotate_record),
    path("archive_config", archive_config),
    path("collect_promotion", collect_promotion),
]
