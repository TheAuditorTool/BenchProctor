from django.http import JsonResponse
from django.urls import path
from ledger_post import post_ledger_entry
from render_header import render_header
from rotate_batch import rotate_batch
from render_batch import render_batch
from enrich_invoice import enrich_invoice
from audit_policy import audit_policy
from rotate_header import rotate_header
from summarize_ledger import summarize_ledger


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("post_ledger_entry", post_ledger_entry),
    path("render_header/<path:path_param>", render_header),
    path("rotate_batch", rotate_batch),
    path("render_batch", render_batch),
    path("enrich_invoice", enrich_invoice),
    path("audit_policy", audit_policy),
    path("rotate_header", rotate_header),
    path("summarize_ledger", summarize_ledger),
]
