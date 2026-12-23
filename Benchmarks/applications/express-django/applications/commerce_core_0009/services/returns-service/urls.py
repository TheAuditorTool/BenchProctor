from django.http import JsonResponse
from django.urls import path, re_path
from return_request import request_return
from archive_batch import archive_batch
from archive_policy import archive_policy
from load_schedule import load_schedule
from reconcile_config import reconcile_config
from summarize_index import summarize_index
from format_record import format_record
from build_schedule import build_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^request_return$", request_return, name="request_return"),
    re_path(r"^archive_batch$", archive_batch, name="archive_batch"),
    re_path(r"^archive_policy$", archive_policy, name="archive_policy"),
    re_path(r"^load_schedule$", load_schedule, name="load_schedule"),
    re_path(r"^reconcile_config$", reconcile_config, name="reconcile_config"),
    re_path(r"^summarize_index$", summarize_index, name="summarize_index"),
    re_path(r"^format_record/(?P<path_param>.+)$", format_record, name="format_record"),
    re_path(r"^build_schedule$", build_schedule, name="build_schedule"),
]
