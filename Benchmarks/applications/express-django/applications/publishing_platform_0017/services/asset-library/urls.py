from django.http import JsonResponse
from django.urls import include, path
import asset_attach
import load_record
import compact_config
import archive_syndication
import publish_record
import summarize_article
import format_digest
import export_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("attach_asset", asset_attach.attach_asset)])),
    path("", include([path("load_record", load_record.load_record)])),
    path("", include([path("compact_config", compact_config.compact_config)])),
    path("", include([path("archive_syndication", archive_syndication.archive_syndication)])),
    path("", include([path("publish_record", publish_record.publish_record)])),
    path("", include([path("summarize_article", summarize_article.summarize_article)])),
    path("", include([path("format_digest", format_digest.format_digest)])),
    path("", include([path("export_config", export_config.export_config)])),
]
