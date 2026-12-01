from django.http import JsonResponse
from django.urls import path
from ticket_create import create_ticket
from resolve_threshold import resolve_threshold
from summarize_profile import summarize_profile
from load_roster import load_roster
from prune_threshold import prune_threshold
from prune_profile import prune_profile
from merge_roster import merge_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("create_ticket", create_ticket),
    path("resolve_threshold", resolve_threshold),
    path("summarize_profile", summarize_profile),
    path("load_roster", load_roster),
    path("prune_threshold", prune_threshold),
    path("prune_profile", prune_profile),
    path("merge_roster", merge_roster),
]
