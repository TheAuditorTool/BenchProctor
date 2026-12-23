from django.http import JsonResponse
from django.urls import path
from partner_register import register_partner
from merge_summary import merge_summary
from fetch_profile import fetch_profile
from audit_header import audit_header
from collect_digest import collect_digest
from audit_partner import audit_partner
from summarize_roster import summarize_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("register_partner", register_partner),
    path("merge_summary", merge_summary),
    path("fetch_profile", fetch_profile),
    path("audit_header", audit_header),
    path("collect_digest", collect_digest),
    path("audit_partner", audit_partner),
    path("summarize_roster", summarize_roster),
]
