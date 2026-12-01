from django.http import JsonResponse
from django.urls import path
from model_apply import apply_model
from collect_schedule import collect_schedule
from format_summary import format_summary
from verify_header import verify_header
from publish_window import publish_window
from annotate_case import annotate_case
from summarize_report import summarize_report
from annotate_index import annotate_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("apply_model", apply_model),
    path("collect_schedule", collect_schedule),
    path("format_summary", format_summary),
    path("verify_header", verify_header),
    path("publish_window", publish_window),
    path("annotate_case", annotate_case),
    path("summarize_report", summarize_report),
    path("annotate_index", annotate_index),
]
