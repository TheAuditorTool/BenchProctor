from django.http import JsonResponse
from django.urls import path, re_path
from template_apply import apply_template
from prune_receipt import prune_receipt
from load_roster import load_roster
from build_profile import build_profile
from validate_policy import validate_policy
from rotate_config import rotate_config
from annotate_membership import annotate_membership
from fetch_receipt import fetch_receipt


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^apply_template$", apply_template, name="apply_template"),
    re_path(r"^prune_receipt$", prune_receipt, name="prune_receipt"),
    re_path(r"^load_roster$", load_roster, name="load_roster"),
    re_path(r"^build_profile$", build_profile, name="build_profile"),
    re_path(r"^validate_policy$", validate_policy, name="validate_policy"),
    re_path(r"^rotate_config$", rotate_config, name="rotate_config"),
    re_path(r"^annotate_membership$", annotate_membership, name="annotate_membership"),
    re_path(r"^fetch_receipt$", fetch_receipt, name="fetch_receipt"),
]
