from django.http import JsonResponse
from django.urls import path
from approval_request import request_approval
from resolve_index import resolve_index
from annotate_artifact import annotate_artifact
from publish_index import publish_index
from annotate_index import annotate_index
from verify_report import verify_report
from verify_index import verify_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("request_approval", request_approval),
    path("resolve_index", resolve_index),
    path("annotate_artifact", annotate_artifact),
    path("publish_index/<path:path_param>", publish_index),
    path("annotate_index", annotate_index),
    path("verify_report", verify_report),
    path("verify_index", verify_index),
]
