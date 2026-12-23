from django.http import JsonResponse
from django.urls import path, re_path
from watchlist_sync import sync_watchlist
from annotate_bundle import annotate_bundle
from compact_ledger import compact_ledger
from rotate_record import rotate_record
from annotate_ledger import annotate_ledger
from normalize_batch import normalize_batch
from compact_bundle import compact_bundle


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^sync_watchlist$", sync_watchlist, name="sync_watchlist"),
    re_path(r"^annotate_bundle$", annotate_bundle, name="annotate_bundle"),
    re_path(r"^compact_ledger$", compact_ledger, name="compact_ledger"),
    re_path(r"^rotate_record$", rotate_record, name="rotate_record"),
    re_path(r"^annotate_ledger$", annotate_ledger, name="annotate_ledger"),
    re_path(r"^normalize_batch$", normalize_batch, name="normalize_batch"),
    re_path(r"^compact_bundle$", compact_bundle, name="compact_bundle"),
]
