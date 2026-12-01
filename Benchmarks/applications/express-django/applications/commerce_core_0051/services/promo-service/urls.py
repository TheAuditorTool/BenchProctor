from django.http import JsonResponse
from django.urls import path
from promo_apply import apply_promo
from rotate_index import rotate_index
from merge_config import merge_config
from summarize_schedule import summarize_schedule
from audit_record import audit_record
from render_manifest import render_manifest
from prune_promotion import prune_promotion
from audit_summary import audit_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("apply_promo", apply_promo),
    path("rotate_index", rotate_index),
    path("merge_config", merge_config),
    path("summarize_schedule", summarize_schedule),
    path("audit_record", audit_record),
    path("render_manifest", render_manifest),
    path("prune_promotion", prune_promotion),
    path("audit_summary", audit_summary),
]
