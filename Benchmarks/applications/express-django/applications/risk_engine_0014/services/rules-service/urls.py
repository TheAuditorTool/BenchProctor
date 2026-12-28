from django.http import JsonResponse
from django.urls import include, path
import rule_evaluate
import validate_record
import validate_window
import fetch_decision
import resolve_threshold
import publish_decision
import reconcile_batch


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("evaluate_rule", rule_evaluate.evaluate_rule)])),
    path("", include([path("validate_record", validate_record.validate_record)])),
    path("", include([path("validate_window", validate_window.validate_window)])),
    path("", include([path("fetch_decision", fetch_decision.fetch_decision)])),
    path("", include([path("resolve_threshold", resolve_threshold.resolve_threshold)])),
    path("", include([path("publish_decision", publish_decision.publish_decision)])),
    path("", include([path("reconcile_batch", reconcile_batch.reconcile_batch)])),
]
