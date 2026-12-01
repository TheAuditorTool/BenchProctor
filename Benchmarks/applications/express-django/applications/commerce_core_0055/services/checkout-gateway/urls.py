from django.http import JsonResponse
from django.urls import path
from checkout_session import start_checkout
from reconcile_bundle import reconcile_bundle
from build_ledger import build_ledger
from export_cart import export_cart
from resolve_threshold import resolve_threshold
from summarize_promotion import summarize_promotion
from load_index import load_index
from rotate_digest import rotate_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("start_checkout", start_checkout),
    path("reconcile_bundle", reconcile_bundle),
    path("build_ledger", build_ledger),
    path("export_cart", export_cart),
    path("resolve_threshold", resolve_threshold),
    path("summarize_promotion", summarize_promotion),
    path("load_index", load_index),
    path("rotate_digest/<path_param>", rotate_digest),
]
