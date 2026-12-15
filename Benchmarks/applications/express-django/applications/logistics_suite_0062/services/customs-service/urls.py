from django.http import JsonResponse
from django.urls import path
from customs_declare import declare_customs
from rotate_config import rotate_config
from build_index import build_index
from load_checkpoint import load_checkpoint
from collect_roster import collect_roster
from validate_ledger import validate_ledger
from enrich_header import enrich_header


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("declare_customs", declare_customs),
    path("rotate_config", rotate_config),
    path("build_index", build_index),
    path("load_checkpoint", load_checkpoint),
    path("collect_roster", collect_roster),
    path("validate_ledger", validate_ledger),
    path("enrich_header", enrich_header),
]
