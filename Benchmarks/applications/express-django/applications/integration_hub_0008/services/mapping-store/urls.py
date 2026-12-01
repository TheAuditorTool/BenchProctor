from django.http import JsonResponse
from django.urls import path
from field_mapping import map_field
from prune_snapshot import prune_snapshot
from audit_index import audit_index
from verify_schedule import verify_schedule
from collect_mapping import collect_mapping
from load_ledger import load_ledger
from validate_threshold import validate_threshold


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("map_field", map_field),
    path("prune_snapshot", prune_snapshot),
    path("audit_index", audit_index),
    path("verify_schedule", verify_schedule),
    path("collect_mapping", collect_mapping),
    path("load_ledger", load_ledger),
    path("validate_threshold", validate_threshold),
]
