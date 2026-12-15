from django.http import JsonResponse
from django.urls import path, re_path
from convert_job import run_conversion
from format_summary import format_summary
from compact_signature import compact_signature
from validate_schedule import validate_schedule
from verify_schedule import verify_schedule
from format_index import format_index
from compact_policy import compact_policy


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^run_conversion$", run_conversion, name="run_conversion"),
    re_path(r"^format_summary$", format_summary, name="format_summary"),
    re_path(r"^compact_signature$", compact_signature, name="compact_signature"),
    re_path(r"^validate_schedule$", validate_schedule, name="validate_schedule"),
    re_path(r"^verify_schedule$", verify_schedule, name="verify_schedule"),
    re_path(r"^format_index$", format_index, name="format_index"),
    re_path(r"^compact_policy$", compact_policy, name="compact_policy"),
]
