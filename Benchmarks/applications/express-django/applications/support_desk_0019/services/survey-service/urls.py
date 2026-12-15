from django.http import JsonResponse
from django.urls import include, path
import survey_send
import collect_config
import merge_report
import export_record
import collect_ticket
import enrich_escalation
import format_report
import enrich_ticket


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("send_survey", survey_send.send_survey)])),
    path("", include([path("collect_config", collect_config.collect_config)])),
    path("", include([path("merge_report", merge_report.merge_report)])),
    path("", include([path("export_record", export_record.export_record)])),
    path("", include([path("collect_ticket", collect_ticket.collect_ticket)])),
    path("", include([path("enrich_escalation", enrich_escalation.enrich_escalation)])),
    path("", include([path("format_report", format_report.format_report)])),
    path("", include([path("enrich_ticket", enrich_ticket.enrich_ticket)])),
]
