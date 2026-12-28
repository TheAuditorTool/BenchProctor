from django.http import JsonResponse
from django.urls import path
from macro_apply import apply_macro
from reconcile_record import reconcile_record
from rotate_schedule import rotate_schedule
from build_header import build_header
from publish_batch import publish_batch
from normalize_ledger import normalize_ledger
from rotate_macro import rotate_macro
from export_snapshot import export_snapshot


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("apply_macro", apply_macro),
    path("reconcile_record", reconcile_record),
    path("rotate_schedule", rotate_schedule),
    path("build_header", build_header),
    path("publish_batch/<path:path_param>", publish_batch),
    path("normalize_ledger", normalize_ledger),
    path("rotate_macro", rotate_macro),
    path("export_snapshot", export_snapshot),
]
