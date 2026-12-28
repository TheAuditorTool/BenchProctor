from django.http import JsonResponse
from django.urls import include, path
import decision_record
import prune_digest
import export_case
import validate_decision
import fetch_schedule
import reconcile_snapshot
import audit_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("record_decision", decision_record.record_decision)])),
    path("", include([path("prune_digest", prune_digest.prune_digest)])),
    path("", include([path("export_case", export_case.export_case)])),
    path("", include([path("validate_decision", validate_decision.validate_decision)])),
    path("", include([path("fetch_schedule", fetch_schedule.fetch_schedule)])),
    path("", include([path("reconcile_snapshot/<path:path_param>", reconcile_snapshot.reconcile_snapshot)])),
    path("", include([path("audit_summary", audit_summary.audit_summary)])),
]
