from django.http import JsonResponse
from django.urls import path, re_path
from ticket_create import create_ticket
from render_receipt import render_receipt
from publish_snapshot import publish_snapshot
from load_roster import load_roster
from collect_macro import collect_macro
from format_roster import format_roster
from summarize_index import summarize_index
from export_summary import export_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^create_ticket$", create_ticket, name="create_ticket"),
    re_path(r"^render_receipt$", render_receipt, name="render_receipt"),
    re_path(r"^publish_snapshot$", publish_snapshot, name="publish_snapshot"),
    re_path(r"^load_roster$", load_roster, name="load_roster"),
    re_path(r"^collect_macro$", collect_macro, name="collect_macro"),
    re_path(r"^format_roster$", format_roster, name="format_roster"),
    re_path(r"^summarize_index$", summarize_index, name="summarize_index"),
    re_path(r"^export_summary$", export_summary, name="export_summary"),
]
