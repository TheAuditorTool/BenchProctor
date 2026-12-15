from django.http import JsonResponse
from django.urls import path, re_path
from decision_record import record_decision
from archive_record import archive_record
from collect_decision import collect_decision
from export_snapshot import export_snapshot
from annotate_receipt import annotate_receipt
from resolve_index import resolve_index
from load_window import load_window


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^record_decision$", record_decision, name="record_decision"),
    re_path(r"^archive_record$", archive_record, name="archive_record"),
    re_path(r"^collect_decision$", collect_decision, name="collect_decision"),
    re_path(r"^export_snapshot$", export_snapshot, name="export_snapshot"),
    re_path(r"^annotate_receipt$", annotate_receipt, name="annotate_receipt"),
    re_path(r"^resolve_index$", resolve_index, name="resolve_index"),
    re_path(r"^load_window$", load_window, name="load_window"),
]
