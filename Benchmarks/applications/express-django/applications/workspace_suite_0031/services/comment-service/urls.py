from django.http import JsonResponse
from django.urls import include, path
import comment_post
import summarize_workspace
import enrich_batch
import collect_profile
import reconcile_workspace
import prune_threshold
import merge_summary


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("post_comment", comment_post.post_comment)])),
    path("", include([path("summarize_workspace", summarize_workspace.summarize_workspace)])),
    path("", include([path("enrich_batch", enrich_batch.enrich_batch)])),
    path("", include([path("collect_profile", collect_profile.collect_profile)])),
    path("", include([path("reconcile_workspace", reconcile_workspace.reconcile_workspace)])),
    path("", include([path("prune_threshold", prune_threshold.prune_threshold)])),
    path("", include([path("merge_summary", merge_summary.merge_summary)])),
]
