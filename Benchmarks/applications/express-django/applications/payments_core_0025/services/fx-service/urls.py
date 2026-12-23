from django.http import JsonResponse
from django.urls import path
from fx_convert import convert_fx
from annotate_summary import annotate_summary
from publish_record import publish_record
from format_index import format_index
from summarize_policy import summarize_policy
from compact_batch import compact_batch
from build_wallet import build_wallet
from resolve_digest import resolve_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("convert_fx", convert_fx),
    path("annotate_summary", annotate_summary),
    path("publish_record/<path:path_param>", publish_record),
    path("format_index", format_index),
    path("summarize_policy", summarize_policy),
    path("compact_batch", compact_batch),
    path("build_wallet", build_wallet),
    path("resolve_digest", resolve_digest),
]
