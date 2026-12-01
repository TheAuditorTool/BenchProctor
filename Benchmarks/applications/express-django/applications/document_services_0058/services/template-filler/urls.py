from django.http import JsonResponse
from django.urls import path
from template_fill import fill_template
from enrich_redaction import enrich_redaction
from fetch_snapshot import fetch_snapshot
from summarize_roster import summarize_roster
from build_manifest import build_manifest
from reconcile_conversion import reconcile_conversion
from annotate_redaction import annotate_redaction


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("fill_template", fill_template),
    path("enrich_redaction", enrich_redaction),
    path("fetch_snapshot", fetch_snapshot),
    path("summarize_roster", summarize_roster),
    path("build_manifest", build_manifest),
    path("reconcile_conversion", reconcile_conversion),
    path("annotate_redaction", annotate_redaction),
]
