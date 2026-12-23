from django.http import JsonResponse
from django.urls import path
from session_create import create_session
from load_record import load_record
from validate_receipt import validate_receipt
from merge_profile import merge_profile
from archive_summary import archive_summary
from rotate_record import rotate_record
from collect_policy import collect_policy
from prune_receipt import prune_receipt


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("create_session", create_session),
    path("load_record", load_record),
    path("validate_receipt", validate_receipt),
    path("merge_profile", merge_profile),
    path("archive_summary", archive_summary),
    path("rotate_record", rotate_record),
    path("collect_policy", collect_policy),
    path("prune_receipt", prune_receipt),
]
