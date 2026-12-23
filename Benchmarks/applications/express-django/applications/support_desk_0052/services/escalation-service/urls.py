from django.http import JsonResponse
from django.urls import include, path
import escalation_raise
import rotate_index
import collect_header
import prune_macro
import normalize_escalation
import build_macro
import annotate_bundle


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("raise_escalation", escalation_raise.raise_escalation)])),
    path("", include([path("rotate_index", rotate_index.rotate_index)])),
    path("", include([path("collect_header", collect_header.collect_header)])),
    path("", include([path("prune_macro", prune_macro.prune_macro)])),
    path("", include([path("normalize_escalation", normalize_escalation.normalize_escalation)])),
    path("", include([path("build_macro", build_macro.build_macro)])),
    path("", include([path("annotate_bundle", annotate_bundle.annotate_bundle)])),
]
