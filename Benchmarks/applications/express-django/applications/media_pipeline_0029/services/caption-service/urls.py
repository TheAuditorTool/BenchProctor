from django.http import JsonResponse
from django.urls import include, path
import caption_extract
import compact_bundle
import archive_policy
import compact_config
import enrich_digest
import resolve_manifest
import annotate_bundle
import audit_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("extract_caption", caption_extract.extract_caption)])),
    path("", include([path("compact_bundle", compact_bundle.compact_bundle)])),
    path("", include([path("archive_policy", archive_policy.archive_policy)])),
    path("", include([path("compact_config", compact_config.compact_config)])),
    path("", include([path("enrich_digest", enrich_digest.enrich_digest)])),
    path("", include([path("resolve_manifest", resolve_manifest.resolve_manifest)])),
    path("", include([path("annotate_bundle", annotate_bundle.annotate_bundle)])),
    path("", include([path("audit_index", audit_index.audit_index)])),
]
