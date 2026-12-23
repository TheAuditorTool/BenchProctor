from django.http import JsonResponse
from django.urls import path, re_path
from profile_update import update_profile
from annotate_policy import annotate_policy
from publish_report import publish_report
from collect_manifest import collect_manifest
from compact_batch import compact_batch
from archive_manifest import archive_manifest
from compact_index import compact_index


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^update_profile$", update_profile, name="update_profile"),
    re_path(r"^annotate_policy$", annotate_policy, name="annotate_policy"),
    re_path(r"^publish_report$", publish_report, name="publish_report"),
    re_path(r"^collect_manifest$", collect_manifest, name="collect_manifest"),
    re_path(r"^compact_batch$", compact_batch, name="compact_batch"),
    re_path(r"^archive_manifest$", archive_manifest, name="archive_manifest"),
    re_path(r"^compact_index$", compact_index, name="compact_index"),
]
