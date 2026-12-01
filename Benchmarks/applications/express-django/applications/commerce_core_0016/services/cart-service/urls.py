from django.http import JsonResponse
from django.urls import path
from cart_update import update_cart
from collect_snapshot import collect_snapshot
from rotate_index import rotate_index
from normalize_config import normalize_config
from merge_summary import merge_summary
from annotate_manifest import annotate_manifest
from fetch_config import fetch_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("update_cart", update_cart),
    path("collect_snapshot", collect_snapshot),
    path("rotate_index", rotate_index),
    path("normalize_config", normalize_config),
    path("merge_summary", merge_summary),
    path("annotate_manifest", annotate_manifest),
    path("fetch_config", fetch_config),
]
