from django.http import JsonResponse
from django.urls import path
from carrier_dispatch import dispatch_carrier
from annotate_config import annotate_config
from summarize_bundle import summarize_bundle
from archive_digest import archive_digest
from render_carrier import render_carrier
from load_roster import load_roster
from summarize_receipt import summarize_receipt
from prune_config import prune_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("dispatch_carrier", dispatch_carrier),
    path("annotate_config", annotate_config),
    path("summarize_bundle", summarize_bundle),
    path("archive_digest", archive_digest),
    path("render_carrier", render_carrier),
    path("load_roster", load_roster),
    path("summarize_receipt", summarize_receipt),
    path("prune_config/<path_param>", prune_config),
]
