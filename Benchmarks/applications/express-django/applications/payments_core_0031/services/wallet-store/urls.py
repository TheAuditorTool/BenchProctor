from django.http import JsonResponse
from django.urls import path, re_path
from wallet_credit import credit_wallet
from validate_checkpoint import validate_checkpoint
from collect_receipt import collect_receipt
from collect_record import collect_record
from build_dispute import build_dispute
from reconcile_schedule import reconcile_schedule
from summarize_header import summarize_header


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^credit_wallet$", credit_wallet, name="credit_wallet"),
    re_path(r"^validate_checkpoint$", validate_checkpoint, name="validate_checkpoint"),
    re_path(r"^collect_receipt$", collect_receipt, name="collect_receipt"),
    re_path(r"^collect_record$", collect_record, name="collect_record"),
    re_path(r"^build_dispute$", build_dispute, name="build_dispute"),
    re_path(r"^reconcile_schedule$", reconcile_schedule, name="reconcile_schedule"),
    re_path(r"^summarize_header$", summarize_header, name="summarize_header"),
]
