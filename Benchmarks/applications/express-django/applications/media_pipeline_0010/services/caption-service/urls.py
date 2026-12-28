from django.http import JsonResponse
from django.urls import path
from caption_extract import extract_caption
from enrich_policy import enrich_policy
from resolve_snapshot import resolve_snapshot
from rotate_ledger import rotate_ledger
from export_threshold import export_threshold
from verify_asset import verify_asset
from prune_config import prune_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("extract_caption", extract_caption),
    path("enrich_policy", enrich_policy),
    path("resolve_snapshot", resolve_snapshot),
    path("rotate_ledger", rotate_ledger),
    path("export_threshold", export_threshold),
    path("verify_asset", verify_asset),
    path("prune_config/<path:path_param>", prune_config),
]
