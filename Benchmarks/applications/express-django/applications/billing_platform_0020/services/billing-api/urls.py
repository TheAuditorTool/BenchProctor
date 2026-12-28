from django.http import JsonResponse
from django.urls import path
from invoice_intake import submit_invoice
from format_record import format_record
from validate_report import validate_report
from normalize_receipt import normalize_receipt
from archive_schedule import archive_schedule
from verify_receipt import verify_receipt
from prune_profile import prune_profile


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("submit_invoice", submit_invoice),
    path("format_record", format_record),
    path("validate_report", validate_report),
    path("normalize_receipt", normalize_receipt),
    path("archive_schedule", archive_schedule),
    path("verify_receipt/<path:path_param>", verify_receipt),
    path("prune_profile/<path:path_param>", prune_profile),
]
