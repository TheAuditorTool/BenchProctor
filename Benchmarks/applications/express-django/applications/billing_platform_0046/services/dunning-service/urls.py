from django.http import JsonResponse
from django.urls import path
from dunning_notice import send_dunning_notice
from rotate_receipt import rotate_receipt
from rotate_window import rotate_window
from export_header import export_header
from summarize_digest import summarize_digest
from normalize_record import normalize_record
from rotate_bundle import rotate_bundle


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("send_dunning_notice", send_dunning_notice),
    path("rotate_receipt", rotate_receipt),
    path("rotate_window", rotate_window),
    path("export_header", export_header),
    path("summarize_digest", summarize_digest),
    path("normalize_record/<path_param>", normalize_record),
    path("rotate_bundle/<path_param>", rotate_bundle),
]
