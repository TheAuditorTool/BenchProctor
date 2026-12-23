from django.http import JsonResponse
from django.urls import include, path
import tax_rate
import summarize_batch
import annotate_batch
import compact_index
import resolve_config
import audit_receipt
import compact_threshold


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("compute_tax", tax_rate.compute_tax)])),
    path("", include([path("summarize_batch", summarize_batch.summarize_batch)])),
    path("", include([path("annotate_batch", annotate_batch.annotate_batch)])),
    path("", include([path("compact_index/<path:path_param>", compact_index.compact_index)])),
    path("", include([path("resolve_config", resolve_config.resolve_config)])),
    path("", include([path("audit_receipt", audit_receipt.audit_receipt)])),
    path("", include([path("compact_threshold", compact_threshold.compact_threshold)])),
]
