from django.http import JsonResponse
from django.urls import include, path
import fx_convert
import render_threshold
import publish_roster
import annotate_header
import enrich_mandate
import resolve_profile
import export_digest
import enrich_snapshot


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("convert_fx", fx_convert.convert_fx)])),
    path("", include([path("render_threshold", render_threshold.render_threshold)])),
    path("", include([path("publish_roster", publish_roster.publish_roster)])),
    path("", include([path("annotate_header", annotate_header.annotate_header)])),
    path("", include([path("enrich_mandate", enrich_mandate.enrich_mandate)])),
    path("", include([path("resolve_profile", resolve_profile.resolve_profile)])),
    path("", include([path("export_digest", export_digest.export_digest)])),
    path("", include([path("enrich_snapshot", enrich_snapshot.enrich_snapshot)])),
]
