from django.http import JsonResponse
from django.urls import path
from attachment_store import store_attachment
from validate_ledger import validate_ledger
from format_escalation import format_escalation
from publish_escalation import publish_escalation
from validate_profile import validate_profile
from resolve_macro import resolve_macro
from audit_record import audit_record
from normalize_checkpoint import normalize_checkpoint


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("store_attachment", store_attachment),
    path("validate_ledger", validate_ledger),
    path("format_escalation", format_escalation),
    path("publish_escalation", publish_escalation),
    path("validate_profile", validate_profile),
    path("resolve_macro", resolve_macro),
    path("audit_record", audit_record),
    path("normalize_checkpoint", normalize_checkpoint),
]
