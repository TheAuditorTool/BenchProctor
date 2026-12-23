from django.http import JsonResponse
from django.urls import path, re_path
from decision_record import record_decision
from enrich_case import enrich_case
from build_bundle import build_bundle
from annotate_summary import annotate_summary
from load_schedule import load_schedule
from fetch_header import fetch_header
from rotate_ledger import rotate_ledger


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^record_decision$", record_decision, name="record_decision"),
    re_path(r"^enrich_case$", enrich_case, name="enrich_case"),
    re_path(r"^build_bundle$", build_bundle, name="build_bundle"),
    re_path(r"^annotate_summary$", annotate_summary, name="annotate_summary"),
    re_path(r"^load_schedule$", load_schedule, name="load_schedule"),
    re_path(r"^fetch_header$", fetch_header, name="fetch_header"),
    re_path(r"^rotate_ledger$", rotate_ledger, name="rotate_ledger"),
]
