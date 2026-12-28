from django.http import JsonResponse
from django.urls import include, path
import taxonomy_tag
import publish_syndication
import resolve_bundle
import resolve_syndication
import publish_revision
import merge_revision
import format_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("tag_taxonomy", taxonomy_tag.tag_taxonomy)])),
    path("", include([path("publish_syndication/<path:path_param>", publish_syndication.publish_syndication)])),
    path("", include([path("resolve_bundle", resolve_bundle.resolve_bundle)])),
    path("", include([path("resolve_syndication", resolve_syndication.resolve_syndication)])),
    path("", include([path("publish_revision", publish_revision.publish_revision)])),
    path("", include([path("merge_revision", merge_revision.merge_revision)])),
    path("", include([path("format_digest", format_digest.format_digest)])),
]
