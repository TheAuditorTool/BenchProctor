from django.http import JsonResponse
from django.urls import include, path
import archive_store
import compact_batch
import publish_bundle
import enrich_receipt
import enrich_bundle
import resolve_checkpoint
import prune_redaction


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("store_archive", archive_store.store_archive)])),
    path("", include([path("compact_batch", compact_batch.compact_batch)])),
    path("", include([path("publish_bundle", publish_bundle.publish_bundle)])),
    path("", include([path("enrich_receipt", enrich_receipt.enrich_receipt)])),
    path("", include([path("enrich_bundle", enrich_bundle.enrich_bundle)])),
    path("", include([path("resolve_checkpoint", resolve_checkpoint.resolve_checkpoint)])),
    path("", include([path("prune_redaction", prune_redaction.prune_redaction)])),
]
