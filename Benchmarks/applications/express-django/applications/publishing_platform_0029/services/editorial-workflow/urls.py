from django.http import JsonResponse
from django.urls import path, re_path
from editorial_review import review_editorial
from render_taxonomy import render_taxonomy
from format_batch import format_batch
from format_config import format_config
from annotate_profile import annotate_profile
from publish_profile import publish_profile
from merge_checkpoint import merge_checkpoint
from collect_snapshot import collect_snapshot


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^review_editorial$", review_editorial, name="review_editorial"),
    re_path(r"^render_taxonomy$", render_taxonomy, name="render_taxonomy"),
    re_path(r"^format_batch$", format_batch, name="format_batch"),
    re_path(r"^format_config$", format_config, name="format_config"),
    re_path(r"^annotate_profile$", annotate_profile, name="annotate_profile"),
    re_path(r"^publish_profile$", publish_profile, name="publish_profile"),
    re_path(r"^merge_checkpoint$", merge_checkpoint, name="merge_checkpoint"),
    re_path(r"^collect_snapshot$", collect_snapshot, name="collect_snapshot"),
]
