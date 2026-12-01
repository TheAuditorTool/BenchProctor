from django.http import JsonResponse
from django.urls import path
from manifest_build import build_manifest
from normalize_waybill import normalize_waybill
from rotate_shipment import rotate_shipment
from resolve_digest import resolve_digest
from verify_roster import verify_roster
from render_config import render_config
from annotate_policy import annotate_policy


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("build_manifest", build_manifest),
    path("normalize_waybill", normalize_waybill),
    path("rotate_shipment", rotate_shipment),
    path("resolve_digest/<path_param>", resolve_digest),
    path("verify_roster", verify_roster),
    path("render_config", render_config),
    path("annotate_policy", annotate_policy),
]
