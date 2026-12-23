from django.http import JsonResponse
from django.urls import path, re_path
from refund_issue import issue_refund
from export_snapshot import export_snapshot
from merge_checkpoint import merge_checkpoint
from merge_dunning import merge_dunning
from fetch_bundle import fetch_bundle
from resolve_config import resolve_config
from fetch_record import fetch_record


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^issue_refund$", issue_refund, name="issue_refund"),
    re_path(r"^export_snapshot$", export_snapshot, name="export_snapshot"),
    re_path(r"^merge_checkpoint/(?P<path_param>.+)$", merge_checkpoint, name="merge_checkpoint"),
    re_path(r"^merge_dunning$", merge_dunning, name="merge_dunning"),
    re_path(r"^fetch_bundle$", fetch_bundle, name="fetch_bundle"),
    re_path(r"^resolve_config$", resolve_config, name="resolve_config"),
    re_path(r"^fetch_record$", fetch_record, name="fetch_record"),
]
