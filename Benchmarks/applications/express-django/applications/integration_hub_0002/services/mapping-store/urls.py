from django.http import JsonResponse
from django.urls import path
from field_mapping import map_field
from load_mapping import load_mapping
from build_policy import build_policy
from archive_batch import archive_batch
from normalize_window import normalize_window
from merge_record import merge_record
from normalize_receipt import normalize_receipt


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("map_field", map_field),
    path("load_mapping", load_mapping),
    path("build_policy", build_policy),
    path("archive_batch", archive_batch),
    path("normalize_window", normalize_window),
    path("merge_record", merge_record),
    path("normalize_receipt", normalize_receipt),
]
