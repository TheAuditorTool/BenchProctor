from django.http import JsonResponse
from django.urls import path, re_path
from dunning_notice import send_dunning_notice
from build_charge import build_charge
from annotate_roster import annotate_roster
from annotate_report import annotate_report
from fetch_window import fetch_window
from rotate_header import rotate_header
from annotate_digest import annotate_digest
from rotate_roster import rotate_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^send_dunning_notice$", send_dunning_notice, name="send_dunning_notice"),
    re_path(r"^build_charge$", build_charge, name="build_charge"),
    re_path(r"^annotate_roster$", annotate_roster, name="annotate_roster"),
    re_path(r"^annotate_report$", annotate_report, name="annotate_report"),
    re_path(r"^fetch_window/(?P<path_param>.+)$", fetch_window, name="fetch_window"),
    re_path(r"^rotate_header$", rotate_header, name="rotate_header"),
    re_path(r"^annotate_digest$", annotate_digest, name="annotate_digest"),
    re_path(r"^rotate_roster$", rotate_roster, name="rotate_roster"),
]
