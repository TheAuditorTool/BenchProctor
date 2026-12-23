from django.http import JsonResponse
from django.urls import include, path
import canary_promote
import collect_summary
import format_approval
import enrich_policy
import annotate_window
import publish_release
import verify_approval
import publish_bundle


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("promote_canary", canary_promote.promote_canary)])),
    path("", include([path("collect_summary", collect_summary.collect_summary)])),
    path("", include([path("format_approval", format_approval.format_approval)])),
    path("", include([path("enrich_policy", enrich_policy.enrich_policy)])),
    path("", include([path("annotate_window", annotate_window.annotate_window)])),
    path("", include([path("publish_release", publish_release.publish_release)])),
    path("", include([path("verify_approval", verify_approval.verify_approval)])),
    path("", include([path("publish_bundle", publish_bundle.publish_bundle)])),
]
