from django.http import JsonResponse
from django.urls import include, path
import mandate_register
import build_digest
import reconcile_bundle
import render_config
import reconcile_header
import load_roster
import annotate_digest
import audit_manifest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("register_mandate", mandate_register.register_mandate)])),
    path("", include([path("build_digest", build_digest.build_digest)])),
    path("", include([path("reconcile_bundle", reconcile_bundle.reconcile_bundle)])),
    path("", include([path("render_config", render_config.render_config)])),
    path("", include([path("reconcile_header", reconcile_header.reconcile_header)])),
    path("", include([path("load_roster", load_roster.load_roster)])),
    path("", include([path("annotate_digest", annotate_digest.annotate_digest)])),
    path("", include([path("audit_manifest", audit_manifest.audit_manifest)])),
]
