from django.http import JsonResponse
from django.urls import include, path
import reservation_hold
import fetch_allocation
import load_roster
import archive_bundle
import load_report
import validate_checkpoint
import rotate_profile


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("hold_reservation", reservation_hold.hold_reservation)])),
    path("", include([path("fetch_allocation", fetch_allocation.fetch_allocation)])),
    path("", include([path("load_roster", load_roster.load_roster)])),
    path("", include([path("archive_bundle", archive_bundle.archive_bundle)])),
    path("", include([path("load_report/<path:path_param>", load_report.load_report)])),
    path("", include([path("validate_checkpoint", validate_checkpoint.validate_checkpoint)])),
    path("", include([path("rotate_profile", rotate_profile.rotate_profile)])),
]
