from django.http import JsonResponse
from django.urls import path
from partner_register import register_partner
from collect_window import collect_window
from fetch_header import fetch_header
from format_webhook import format_webhook
from verify_policy import verify_policy
from summarize_config import summarize_config
from annotate_profile import annotate_profile
from render_partner import render_partner


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("register_partner", register_partner),
    path("collect_window", collect_window),
    path("fetch_header", fetch_header),
    path("format_webhook", format_webhook),
    path("verify_policy", verify_policy),
    path("summarize_config", summarize_config),
    path("annotate_profile", annotate_profile),
    path("render_partner", render_partner),
]
