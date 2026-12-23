from django.http import JsonResponse
from django.urls import path
from risk_score import score_risk
from compact_receipt import compact_receipt
from export_digest import export_digest
from publish_profile import publish_profile
from normalize_threshold import normalize_threshold
from merge_report import merge_report
from format_index import format_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("score_risk", score_risk),
    path("compact_receipt", compact_receipt),
    path("export_digest", export_digest),
    path("publish_profile", publish_profile),
    path("normalize_threshold/<path:path_param>", normalize_threshold),
    path("merge_report", merge_report),
    path("format_index", format_index),
]
