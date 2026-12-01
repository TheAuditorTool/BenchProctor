from django.http import JsonResponse
from django.urls import path
from partner_register import register_partner
from normalize_mapping import normalize_mapping
from validate_threshold import validate_threshold
from validate_digest import validate_digest
from annotate_policy import annotate_policy
from load_schedule import load_schedule
from validate_summary import validate_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("register_partner", register_partner),
    path("normalize_mapping", normalize_mapping),
    path("validate_threshold", validate_threshold),
    path("validate_digest", validate_digest),
    path("annotate_policy", annotate_policy),
    path("load_schedule", load_schedule),
    path("validate_summary", validate_summary),
]
