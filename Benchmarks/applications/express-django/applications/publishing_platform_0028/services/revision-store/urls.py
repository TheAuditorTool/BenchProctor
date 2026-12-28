from django.http import JsonResponse
from django.urls import path, re_path
from revision_save import save_revision
from render_bundle import render_bundle
from render_header import render_header
from merge_config import merge_config
from format_header import format_header
from annotate_index import annotate_index
from reconcile_record import reconcile_record


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^save_revision$", save_revision, name="save_revision"),
    re_path(r"^render_bundle$", render_bundle, name="render_bundle"),
    re_path(r"^render_header$", render_header, name="render_header"),
    re_path(r"^merge_config$", merge_config, name="merge_config"),
    re_path(r"^format_header$", format_header, name="format_header"),
    re_path(r"^annotate_index$", annotate_index, name="annotate_index"),
    re_path(r"^reconcile_record$", reconcile_record, name="reconcile_record"),
]
