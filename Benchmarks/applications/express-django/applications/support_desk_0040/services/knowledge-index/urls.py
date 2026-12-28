from django.http import JsonResponse
from django.urls import include, path
import knowledge_search
import compact_survey
import merge_summary
import load_window
import load_report
import export_report
import publish_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("search_knowledge", knowledge_search.search_knowledge)])),
    path("", include([path("compact_survey", compact_survey.compact_survey)])),
    path("", include([path("merge_summary", merge_summary.merge_summary)])),
    path("", include([path("load_window", load_window.load_window)])),
    path("", include([path("load_report", load_report.load_report)])),
    path("", include([path("export_report", export_report.export_report)])),
    path("", include([path("publish_config", publish_config.publish_config)])),
]
