from django.http import JsonResponse
from django.urls import path, re_path
from tax_rate import compute_tax
from archive_charge import archive_charge
from fetch_bundle import fetch_bundle
from export_charge import export_charge
from archive_digest import archive_digest
from summarize_checkpoint import summarize_checkpoint
from prune_manifest import prune_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^compute_tax$", compute_tax, name="compute_tax"),
    re_path(r"^archive_charge$", archive_charge, name="archive_charge"),
    re_path(r"^fetch_bundle$", fetch_bundle, name="fetch_bundle"),
    re_path(r"^export_charge$", export_charge, name="export_charge"),
    re_path(r"^archive_digest$", archive_digest, name="archive_digest"),
    re_path(r"^summarize_checkpoint$", summarize_checkpoint, name="summarize_checkpoint"),
    re_path(r"^prune_manifest$", prune_manifest, name="prune_manifest"),
]
