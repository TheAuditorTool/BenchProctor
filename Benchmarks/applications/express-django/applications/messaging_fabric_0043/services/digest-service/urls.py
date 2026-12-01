from django.http import JsonResponse
from django.urls import path
from digest_roll import roll_digest
from resolve_message import resolve_message
from rotate_threshold import rotate_threshold
from publish_ledger import publish_ledger
from summarize_ledger import summarize_ledger
from merge_receipt import merge_receipt
from fetch_delivery import fetch_delivery


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("roll_digest", roll_digest),
    path("resolve_message", resolve_message),
    path("rotate_threshold", rotate_threshold),
    path("publish_ledger", publish_ledger),
    path("summarize_ledger", summarize_ledger),
    path("merge_receipt", merge_receipt),
    path("fetch_delivery", fetch_delivery),
]
