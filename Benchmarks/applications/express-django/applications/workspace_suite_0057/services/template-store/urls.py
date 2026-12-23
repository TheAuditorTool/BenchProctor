from django.http import JsonResponse
from django.urls import include, path
import template_apply
import collect_membership
import format_summary
import rotate_profile
import resolve_checkpoint
import build_profile
import enrich_threshold
import load_header


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("apply_template", template_apply.apply_template)])),
    path("", include([path("collect_membership", collect_membership.collect_membership)])),
    path("", include([path("format_summary", format_summary.format_summary)])),
    path("", include([path("rotate_profile", rotate_profile.rotate_profile)])),
    path("", include([path("resolve_checkpoint", resolve_checkpoint.resolve_checkpoint)])),
    path("", include([path("build_profile", build_profile.build_profile)])),
    path("", include([path("enrich_threshold", enrich_threshold.enrich_threshold)])),
    path("", include([path("load_header", load_header.load_header)])),
]
