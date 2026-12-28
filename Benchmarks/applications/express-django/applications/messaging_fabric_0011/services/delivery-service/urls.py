from django.http import JsonResponse
from django.urls import path, re_path
from delivery_dispatch import dispatch_delivery
from audit_digest import audit_digest
from compact_profile import compact_profile
from compact_record import compact_record
from annotate_message import annotate_message
from render_record import render_record
from compact_summary import compact_summary
from archive_schedule import archive_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^dispatch_delivery$", dispatch_delivery, name="dispatch_delivery"),
    re_path(r"^audit_digest/(?P<path_param>.+)$", audit_digest, name="audit_digest"),
    re_path(r"^compact_profile$", compact_profile, name="compact_profile"),
    re_path(r"^compact_record$", compact_record, name="compact_record"),
    re_path(r"^annotate_message$", annotate_message, name="annotate_message"),
    re_path(r"^render_record$", render_record, name="render_record"),
    re_path(r"^compact_summary$", compact_summary, name="compact_summary"),
    re_path(r"^archive_schedule$", archive_schedule, name="archive_schedule"),
]
