from django.http import JsonResponse
from django.urls import path, re_path
from connector_invoke import invoke_connector
from resolve_mapping import resolve_mapping
from annotate_summary import annotate_summary
from collect_window import collect_window
from audit_summary import audit_summary
from format_window import format_window
from render_profile import render_profile
from rotate_index import rotate_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^invoke_connector$", invoke_connector, name="invoke_connector"),
    re_path(r"^resolve_mapping$", resolve_mapping, name="resolve_mapping"),
    re_path(r"^annotate_summary$", annotate_summary, name="annotate_summary"),
    re_path(r"^collect_window$", collect_window, name="collect_window"),
    re_path(r"^audit_summary$", audit_summary, name="audit_summary"),
    re_path(r"^format_window$", format_window, name="format_window"),
    re_path(r"^render_profile$", render_profile, name="render_profile"),
    re_path(r"^rotate_index$", rotate_index, name="rotate_index"),
]
