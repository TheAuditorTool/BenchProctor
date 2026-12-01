from django.http import JsonResponse
from django.urls import path
from carrier_dispatch import dispatch_carrier
from load_batch import load_batch
from enrich_profile import enrich_profile
from normalize_batch import normalize_batch
from collect_threshold import collect_threshold
from verify_checkpoint import verify_checkpoint
from annotate_checkpoint import annotate_checkpoint
from verify_schedule import verify_schedule


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("dispatch_carrier", dispatch_carrier),
    path("load_batch", load_batch),
    path("enrich_profile", enrich_profile),
    path("normalize_batch", normalize_batch),
    path("collect_threshold", collect_threshold),
    path("verify_checkpoint", verify_checkpoint),
    path("annotate_checkpoint", annotate_checkpoint),
    path("verify_schedule", verify_schedule),
]
