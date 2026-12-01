from django.http import JsonResponse
from django.urls import path
from release_cut import cut_release
from render_schedule import render_schedule
from build_approval import build_approval
from compact_batch import compact_batch
from build_profile import build_profile
from load_ledger import load_ledger
from fetch_ledger import fetch_ledger
from fetch_canary import fetch_canary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("cut_release", cut_release),
    path("render_schedule", render_schedule),
    path("build_approval", build_approval),
    path("compact_batch", compact_batch),
    path("build_profile", build_profile),
    path("load_ledger", load_ledger),
    path("fetch_ledger", fetch_ledger),
    path("fetch_canary", fetch_canary),
]
