from django.http import JsonResponse
from django.urls import include, path
import partner_register
import rotate_snapshot
import publish_snapshot
import load_digest
import normalize_ledger
import publish_ledger
import render_report
import format_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("register_partner", partner_register.register_partner)])),
    path("", include([path("rotate_snapshot", rotate_snapshot.rotate_snapshot)])),
    path("", include([path("publish_snapshot", publish_snapshot.publish_snapshot)])),
    path("", include([path("load_digest", load_digest.load_digest)])),
    path("", include([path("normalize_ledger", normalize_ledger.normalize_ledger)])),
    path("", include([path("publish_ledger", publish_ledger.publish_ledger)])),
    path("", include([path("render_report", render_report.render_report)])),
    path("", include([path("format_config", format_config.format_config)])),
]
