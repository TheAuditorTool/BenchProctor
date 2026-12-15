from django.http import JsonResponse
from django.urls import path
from share_grant import grant_share
from publish_ledger import publish_ledger
from load_comment import load_comment
from validate_window import validate_window
from publish_window import publish_window
from validate_snapshot import validate_snapshot
from annotate_ledger import annotate_ledger


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("grant_share", grant_share),
    path("publish_ledger", publish_ledger),
    path("load_comment", load_comment),
    path("validate_window", validate_window),
    path("publish_window", publish_window),
    path("validate_snapshot", validate_snapshot),
    path("annotate_ledger", annotate_ledger),
]
