from django.http import JsonResponse
from django.urls import include, path
import presence_track
import verify_membership
import summarize_membership
import resolve_batch
import publish_checkpoint
import export_membership
import build_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("track_presence", presence_track.track_presence)])),
    path("", include([path("verify_membership", verify_membership.verify_membership)])),
    path("", include([path("summarize_membership", summarize_membership.summarize_membership)])),
    path("", include([path("resolve_batch", resolve_batch.resolve_batch)])),
    path("", include([path("publish_checkpoint", publish_checkpoint.publish_checkpoint)])),
    path("", include([path("export_membership", export_membership.export_membership)])),
    path("", include([path("build_digest", build_digest.build_digest)])),
]
