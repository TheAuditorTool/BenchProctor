from django.http import JsonResponse
from django.urls import path, re_path
from macro_apply import apply_macro
from verify_survey import verify_survey
from publish_escalation import publish_escalation
from validate_escalation import validate_escalation
from reconcile_index import reconcile_index
from archive_record import archive_record
from build_window import build_window
from verify_checkpoint import verify_checkpoint


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^apply_macro$", apply_macro, name="apply_macro"),
    re_path(r"^verify_survey$", verify_survey, name="verify_survey"),
    re_path(r"^publish_escalation$", publish_escalation, name="publish_escalation"),
    re_path(r"^validate_escalation$", validate_escalation, name="validate_escalation"),
    re_path(r"^reconcile_index$", reconcile_index, name="reconcile_index"),
    re_path(r"^archive_record$", archive_record, name="archive_record"),
    re_path(r"^build_window$", build_window, name="build_window"),
    re_path(r"^verify_checkpoint$", verify_checkpoint, name="verify_checkpoint"),
]
