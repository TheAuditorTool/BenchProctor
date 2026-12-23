from django.http import JsonResponse
from django.urls import include, path
import dispute_open
import prune_record
import render_batch
import annotate_mandate
import render_payout
import rotate_manifest
import collect_record


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("open_dispute", dispute_open.open_dispute)])),
    path("", include([path("prune_record", prune_record.prune_record)])),
    path("", include([path("render_batch", render_batch.render_batch)])),
    path("", include([path("annotate_mandate", annotate_mandate.annotate_mandate)])),
    path("", include([path("render_payout", render_payout.render_payout)])),
    path("", include([path("rotate_manifest", rotate_manifest.rotate_manifest)])),
    path("", include([path("collect_record", collect_record.collect_record)])),
]
