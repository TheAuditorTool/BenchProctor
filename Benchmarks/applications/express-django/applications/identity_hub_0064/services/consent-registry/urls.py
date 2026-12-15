from django.http import JsonResponse
from django.urls import path
from consent_record import record_consent
from enrich_digest import enrich_digest
from validate_checkpoint import validate_checkpoint
from verify_session import verify_session
from publish_consent import publish_consent
from collect_report import collect_report
from resolve_index import resolve_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("record_consent", record_consent),
    path("enrich_digest", enrich_digest),
    path("validate_checkpoint", validate_checkpoint),
    path("verify_session/<path:path_param>", verify_session),
    path("publish_consent", publish_consent),
    path("collect_report", collect_report),
    path("resolve_index", resolve_index),
]
