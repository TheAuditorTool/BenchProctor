from django.http import JsonResponse
from django.urls import path
from quota_enforce import enforce_quota
from build_schedule import build_schedule
from rotate_header import rotate_header
from render_ledger import render_ledger
from export_secret import export_secret
from enrich_tenant import enrich_tenant
from audit_batch import audit_batch
from reconcile_quota import reconcile_quota


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("enforce_quota", enforce_quota),
    path("build_schedule", build_schedule),
    path("rotate_header", rotate_header),
    path("render_ledger", render_ledger),
    path("export_secret", export_secret),
    path("enrich_tenant", enrich_tenant),
    path("audit_batch", audit_batch),
    path("reconcile_quota", reconcile_quota),
]
