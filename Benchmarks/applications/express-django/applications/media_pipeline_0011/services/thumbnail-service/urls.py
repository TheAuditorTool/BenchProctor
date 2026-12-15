from django.http import JsonResponse
from django.urls import path, re_path
from thumbnail_render import render_thumbnail
from load_ledger import load_ledger
from merge_window import merge_window
from enrich_rendition import enrich_rendition
from compact_ledger import compact_ledger
from format_config import format_config
from load_digest import load_digest
from validate_digest import validate_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^render_thumbnail$", render_thumbnail, name="render_thumbnail"),
    re_path(r"^load_ledger$", load_ledger, name="load_ledger"),
    re_path(r"^merge_window$", merge_window, name="merge_window"),
    re_path(r"^enrich_rendition$", enrich_rendition, name="enrich_rendition"),
    re_path(r"^compact_ledger$", compact_ledger, name="compact_ledger"),
    re_path(r"^format_config$", format_config, name="format_config"),
    re_path(r"^load_digest$", load_digest, name="load_digest"),
    re_path(r"^validate_digest$", validate_digest, name="validate_digest"),
]
