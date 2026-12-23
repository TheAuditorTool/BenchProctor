from django.http import JsonResponse
from django.urls import path, re_path
from secret_fetch import fetch_secret
from prune_receipt import prune_receipt
from normalize_checkpoint import normalize_checkpoint
from reconcile_bundle import reconcile_bundle
from export_manifest import export_manifest
from format_bundle import format_bundle
from summarize_batch import summarize_batch
from export_roster import export_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^fetch_secret$", fetch_secret, name="fetch_secret"),
    re_path(r"^prune_receipt$", prune_receipt, name="prune_receipt"),
    re_path(r"^normalize_checkpoint$", normalize_checkpoint, name="normalize_checkpoint"),
    re_path(r"^reconcile_bundle$", reconcile_bundle, name="reconcile_bundle"),
    re_path(r"^export_manifest/(?P<path_param>.+)$", export_manifest, name="export_manifest"),
    re_path(r"^format_bundle$", format_bundle, name="format_bundle"),
    re_path(r"^summarize_batch$", summarize_batch, name="summarize_batch"),
    re_path(r"^export_roster$", export_roster, name="export_roster"),
]
