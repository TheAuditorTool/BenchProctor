from django.http import JsonResponse
from django.urls import path, re_path
from reorder_plan import plan_reorder
from rotate_header import rotate_header
from publish_checkpoint import publish_checkpoint
from audit_allocation import audit_allocation
from rotate_summary import rotate_summary
from verify_threshold import verify_threshold
from collect_receipt import collect_receipt
from rotate_report import rotate_report


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^plan_reorder$", plan_reorder, name="plan_reorder"),
    re_path(r"^rotate_header$", rotate_header, name="rotate_header"),
    re_path(r"^publish_checkpoint$", publish_checkpoint, name="publish_checkpoint"),
    re_path(r"^audit_allocation$", audit_allocation, name="audit_allocation"),
    re_path(r"^rotate_summary$", rotate_summary, name="rotate_summary"),
    re_path(r"^verify_threshold$", verify_threshold, name="verify_threshold"),
    re_path(r"^collect_receipt$", collect_receipt, name="collect_receipt"),
    re_path(r"^rotate_report$", rotate_report, name="rotate_report"),
]
