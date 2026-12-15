from django.http import JsonResponse
from django.urls import path, re_path
from metric_ingest import ingest_metric
from fetch_policy import fetch_policy
from validate_threshold import validate_threshold
from format_receipt import format_receipt
from enrich_config import enrich_config
from archive_index import archive_index
from normalize_digest import normalize_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^ingest_metric$", ingest_metric, name="ingest_metric"),
    re_path(r"^fetch_policy$", fetch_policy, name="fetch_policy"),
    re_path(r"^validate_threshold$", validate_threshold, name="validate_threshold"),
    re_path(r"^format_receipt$", format_receipt, name="format_receipt"),
    re_path(r"^enrich_config$", enrich_config, name="enrich_config"),
    re_path(r"^archive_index/(?P<path_param>.+)$", archive_index, name="archive_index"),
    re_path(r"^normalize_digest$", normalize_digest, name="normalize_digest"),
]
