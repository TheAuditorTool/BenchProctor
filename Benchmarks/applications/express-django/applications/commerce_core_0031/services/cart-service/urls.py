from django.http import JsonResponse
from django.urls import path
from cart_update import update_cart
from format_snapshot import format_snapshot
from prune_roster import prune_roster
from publish_receipt import publish_receipt
from build_threshold import build_threshold
from normalize_window import normalize_window
from publish_order import publish_order
from rotate_profile import rotate_profile


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("update_cart", update_cart),
    path("format_snapshot", format_snapshot),
    path("prune_roster", prune_roster),
    path("publish_receipt", publish_receipt),
    path("build_threshold", build_threshold),
    path("normalize_window", normalize_window),
    path("publish_order", publish_order),
    path("rotate_profile", rotate_profile),
]
