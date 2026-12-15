from django.http import JsonResponse
from django.urls import path
from ledger_post import post_ledger_entry
from collect_threshold import collect_threshold
from archive_digest import archive_digest
from export_record import export_record
from summarize_index import summarize_index
from merge_dunning import merge_dunning
from render_invoice import render_invoice


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("post_ledger_entry", post_ledger_entry),
    path("collect_threshold", collect_threshold),
    path("archive_digest", archive_digest),
    path("export_record", export_record),
    path("summarize_index", summarize_index),
    path("merge_dunning", merge_dunning),
    path("render_invoice", render_invoice),
]
