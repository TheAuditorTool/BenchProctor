from django.http import JsonResponse
from django.urls import path, re_path
from wallet_credit import credit_wallet
from merge_threshold import merge_threshold
from export_receipt import export_receipt
from rotate_index import rotate_index
from reconcile_roster import reconcile_roster
from verify_config import verify_config
from archive_threshold import archive_threshold
from load_record import load_record


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^credit_wallet$", credit_wallet, name="credit_wallet"),
    re_path(r"^merge_threshold$", merge_threshold, name="merge_threshold"),
    re_path(r"^export_receipt$", export_receipt, name="export_receipt"),
    re_path(r"^rotate_index/(?P<path_param>.+)$", rotate_index, name="rotate_index"),
    re_path(r"^reconcile_roster$", reconcile_roster, name="reconcile_roster"),
    re_path(r"^verify_config$", verify_config, name="verify_config"),
    re_path(r"^archive_threshold$", archive_threshold, name="archive_threshold"),
    re_path(r"^load_record/(?P<path_param>.+)$", load_record, name="load_record"),
]
