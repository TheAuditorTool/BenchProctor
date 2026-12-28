from django.http import JsonResponse
from django.urls import path, re_path
from warehouse_sync import sync_warehouse
from format_policy import format_policy
from render_profile import render_profile
from prune_ledger import prune_ledger
from merge_threshold import merge_threshold
from summarize_allocation import summarize_allocation
from render_header import render_header
from build_stock import build_stock


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^sync_warehouse$", sync_warehouse, name="sync_warehouse"),
    re_path(r"^format_policy$", format_policy, name="format_policy"),
    re_path(r"^render_profile$", render_profile, name="render_profile"),
    re_path(r"^prune_ledger$", prune_ledger, name="prune_ledger"),
    re_path(r"^merge_threshold$", merge_threshold, name="merge_threshold"),
    re_path(r"^summarize_allocation$", summarize_allocation, name="summarize_allocation"),
    re_path(r"^render_header$", render_header, name="render_header"),
    re_path(r"^build_stock$", build_stock, name="build_stock"),
]
