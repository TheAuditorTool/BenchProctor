from django.http import JsonResponse
from django.urls import path
from dunning_notice import send_dunning_notice
from format_bundle import format_bundle
from verify_ledger import verify_ledger
from prune_charge import prune_charge
from archive_digest import archive_digest
from compact_index import compact_index
from normalize_snapshot import normalize_snapshot


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("send_dunning_notice", send_dunning_notice),
    path("format_bundle", format_bundle),
    path("verify_ledger", verify_ledger),
    path("prune_charge", prune_charge),
    path("archive_digest", archive_digest),
    path("compact_index", compact_index),
    path("normalize_snapshot", normalize_snapshot),
]
