from django.http import JsonResponse
from django.urls import path, re_path
from tracking_poll import poll_tracking
from audit_digest import audit_digest
from normalize_bundle import normalize_bundle
from annotate_profile import annotate_profile
from validate_threshold import validate_threshold
from enrich_index import enrich_index
from summarize_label import summarize_label
from render_receipt import render_receipt


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^poll_tracking$", poll_tracking, name="poll_tracking"),
    re_path(r"^audit_digest$", audit_digest, name="audit_digest"),
    re_path(r"^normalize_bundle$", normalize_bundle, name="normalize_bundle"),
    re_path(r"^annotate_profile$", annotate_profile, name="annotate_profile"),
    re_path(r"^validate_threshold$", validate_threshold, name="validate_threshold"),
    re_path(r"^enrich_index$", enrich_index, name="enrich_index"),
    re_path(r"^summarize_label$", summarize_label, name="summarize_label"),
    re_path(r"^render_receipt$", render_receipt, name="render_receipt"),
]
