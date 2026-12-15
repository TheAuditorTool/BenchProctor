from django.http import JsonResponse
from django.urls import include, path
import dunning_notice
import verify_profile
import format_window
import audit_schedule
import audit_snapshot
import collect_batch
import rotate_manifest
import summarize_header


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("send_dunning_notice", dunning_notice.send_dunning_notice)])),
    path("", include([path("verify_profile", verify_profile.verify_profile)])),
    path("", include([path("format_window", format_window.format_window)])),
    path("", include([path("audit_schedule", audit_schedule.audit_schedule)])),
    path("", include([path("audit_snapshot", audit_snapshot.audit_snapshot)])),
    path("", include([path("collect_batch", collect_batch.collect_batch)])),
    path("", include([path("rotate_manifest", rotate_manifest.rotate_manifest)])),
    path("", include([path("summarize_header", summarize_header.summarize_header)])),
]
