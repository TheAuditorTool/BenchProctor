from django.http import JsonResponse
from django.urls import path
from dunning_notice import send_dunning_notice
from audit_index import audit_index
from validate_profile import validate_profile
from fetch_statement import fetch_statement
from prune_dunning import prune_dunning
from build_record import build_record
from load_invoice import load_invoice
from publish_summary import publish_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("send_dunning_notice", send_dunning_notice),
    path("audit_index", audit_index),
    path("validate_profile/<path_param>", validate_profile),
    path("fetch_statement", fetch_statement),
    path("prune_dunning", prune_dunning),
    path("build_record", build_record),
    path("load_invoice", load_invoice),
    path("publish_summary/<path_param>", publish_summary),
]
