from django.http import JsonResponse
from django.urls import path, re_path
from session_create import create_session
from reconcile_index import reconcile_index
from load_summary import load_summary
from prune_header import prune_header
from publish_token import publish_token
from archive_bundle import archive_bundle
from render_index import render_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^create_session$", create_session, name="create_session"),
    re_path(r"^reconcile_index$", reconcile_index, name="reconcile_index"),
    re_path(r"^load_summary$", load_summary, name="load_summary"),
    re_path(r"^prune_header$", prune_header, name="prune_header"),
    re_path(r"^publish_token$", publish_token, name="publish_token"),
    re_path(r"^archive_bundle$", archive_bundle, name="archive_bundle"),
    re_path(r"^render_index$", render_index, name="render_index"),
]
