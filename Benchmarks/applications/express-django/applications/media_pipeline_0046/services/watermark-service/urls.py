from django.http import JsonResponse
from django.urls import path, re_path
from watermark_apply import apply_watermark
from prune_record import prune_record
from publish_report import publish_report
from reconcile_record import reconcile_record
from merge_report import merge_report
from merge_summary import merge_summary
from normalize_snapshot import normalize_snapshot


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^apply_watermark$", apply_watermark, name="apply_watermark"),
    re_path(r"^prune_record/(?P<path_param>.+)$", prune_record, name="prune_record"),
    re_path(r"^publish_report$", publish_report, name="publish_report"),
    re_path(r"^reconcile_record$", reconcile_record, name="reconcile_record"),
    re_path(r"^merge_report$", merge_report, name="merge_report"),
    re_path(r"^merge_summary/(?P<path_param>.+)$", merge_summary, name="merge_summary"),
    re_path(r"^normalize_snapshot$", normalize_snapshot, name="normalize_snapshot"),
]
