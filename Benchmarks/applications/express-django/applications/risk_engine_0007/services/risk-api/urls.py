from django.http import JsonResponse
from django.urls import path
from risk_score import score_risk
from resolve_schedule import resolve_schedule
from archive_case import archive_case
from format_header import format_header
from publish_index import publish_index
from verify_profile import verify_profile
from verify_receipt import verify_receipt


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("score_risk", score_risk),
    path("resolve_schedule", resolve_schedule),
    path("archive_case", archive_case),
    path("format_header", format_header),
    path("publish_index", publish_index),
    path("verify_profile", verify_profile),
    path("verify_receipt", verify_receipt),
]
