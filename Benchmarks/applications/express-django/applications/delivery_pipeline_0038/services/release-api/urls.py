from django.http import JsonResponse
from django.urls import include, path
import release_cut
import audit_threshold
import annotate_release
import format_ledger
import audit_checkpoint
import resolve_bundle
import annotate_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("cut_release", release_cut.cut_release)])),
    path("", include([path("audit_threshold", audit_threshold.audit_threshold)])),
    path("", include([path("annotate_release", annotate_release.annotate_release)])),
    path("", include([path("format_ledger", format_ledger.format_ledger)])),
    path("", include([path("audit_checkpoint", audit_checkpoint.audit_checkpoint)])),
    path("", include([path("resolve_bundle", resolve_bundle.resolve_bundle)])),
    path("", include([path("annotate_schedule", annotate_schedule.annotate_schedule)])),
]
