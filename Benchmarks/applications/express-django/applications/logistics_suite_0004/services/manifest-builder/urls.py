from django.http import JsonResponse
from django.urls import path
from manifest_build import build_manifest
from collect_batch import collect_batch
from collect_schedule import collect_schedule
from summarize_profile import summarize_profile
from archive_checkpoint import archive_checkpoint
from archive_manifest import archive_manifest
from prune_schedule import prune_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("build_manifest", build_manifest),
    path("collect_batch", collect_batch),
    path("collect_schedule", collect_schedule),
    path("summarize_profile", summarize_profile),
    path("archive_checkpoint", archive_checkpoint),
    path("archive_manifest", archive_manifest),
    path("prune_schedule", prune_schedule),
]
