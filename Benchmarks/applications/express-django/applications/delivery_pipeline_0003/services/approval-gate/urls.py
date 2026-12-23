from django.http import JsonResponse
from django.urls import path
from approval_request import request_approval
from render_index import render_index
from summarize_header import summarize_header
from reconcile_receipt import reconcile_receipt
from validate_batch import validate_batch
from publish_canary import publish_canary
from audit_index import audit_index
from verify_digest import verify_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("request_approval", request_approval),
    path("render_index", render_index),
    path("summarize_header", summarize_header),
    path("reconcile_receipt", reconcile_receipt),
    path("validate_batch", validate_batch),
    path("publish_canary", publish_canary),
    path("audit_index", audit_index),
    path("verify_digest", verify_digest),
]
