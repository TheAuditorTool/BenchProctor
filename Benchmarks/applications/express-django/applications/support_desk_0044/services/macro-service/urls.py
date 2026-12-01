from django.http import JsonResponse
from django.urls import path
from macro_apply import apply_macro
from export_report import export_report
from export_receipt import export_receipt
from archive_threshold import archive_threshold
from enrich_escalation import enrich_escalation
from compact_digest import compact_digest
from resolve_checkpoint import resolve_checkpoint


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("apply_macro", apply_macro),
    path("export_report", export_report),
    path("export_receipt", export_receipt),
    path("archive_threshold", archive_threshold),
    path("enrich_escalation", enrich_escalation),
    path("compact_digest", compact_digest),
    path("resolve_checkpoint", resolve_checkpoint),
]
