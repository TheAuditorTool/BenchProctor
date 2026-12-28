from django.http import JsonResponse
from django.urls import path, re_path
from ledger_post import post_ledger_entry
from annotate_roster import annotate_roster
from normalize_roster import normalize_roster
from build_header import build_header
from enrich_dunning import enrich_dunning
from reconcile_manifest import reconcile_manifest
from validate_report import validate_report
from validate_policy import validate_policy


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^post_ledger_entry$", post_ledger_entry, name="post_ledger_entry"),
    re_path(r"^annotate_roster$", annotate_roster, name="annotate_roster"),
    re_path(r"^normalize_roster$", normalize_roster, name="normalize_roster"),
    re_path(r"^build_header$", build_header, name="build_header"),
    re_path(r"^enrich_dunning$", enrich_dunning, name="enrich_dunning"),
    re_path(r"^reconcile_manifest$", reconcile_manifest, name="reconcile_manifest"),
    re_path(r"^validate_report$", validate_report, name="validate_report"),
    re_path(r"^validate_policy/(?P<path_param>.+)$", validate_policy, name="validate_policy"),
]
