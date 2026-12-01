from django.http import JsonResponse
from django.urls import path
from sample_config import configure_sample
from annotate_trace import annotate_trace
from fetch_receipt import fetch_receipt
from merge_record import merge_record
from verify_threshold import verify_threshold
from rotate_trace import rotate_trace
from audit_metric import audit_metric


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("configure_sample", configure_sample),
    path("annotate_trace", annotate_trace),
    path("fetch_receipt", fetch_receipt),
    path("merge_record/<path_param>", merge_record),
    path("verify_threshold", verify_threshold),
    path("rotate_trace", rotate_trace),
    path("audit_metric", audit_metric),
]
