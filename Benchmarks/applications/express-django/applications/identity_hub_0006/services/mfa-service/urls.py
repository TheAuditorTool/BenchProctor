from django.http import JsonResponse
from django.urls import include, path
import mfa_verify
import audit_ledger
import summarize_batch
import reconcile_policy
import collect_checkpoint
import archive_token
import merge_record


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("verify_mfa", mfa_verify.verify_mfa)])),
    path("", include([path("audit_ledger", audit_ledger.audit_ledger)])),
    path("", include([path("summarize_batch", summarize_batch.summarize_batch)])),
    path("", include([path("reconcile_policy", reconcile_policy.reconcile_policy)])),
    path("", include([path("collect_checkpoint", collect_checkpoint.collect_checkpoint)])),
    path("", include([path("archive_token", archive_token.archive_token)])),
    path("", include([path("merge_record", merge_record.merge_record)])),
]
