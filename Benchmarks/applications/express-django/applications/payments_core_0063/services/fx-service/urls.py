from django.http import JsonResponse
from django.urls import path, re_path
from fx_convert import convert_fx
from rotate_batch import rotate_batch
from prune_record import prune_record
from audit_schedule import audit_schedule
from annotate_threshold import annotate_threshold
from reconcile_batch import reconcile_batch
from compact_roster import compact_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^convert_fx$", convert_fx, name="convert_fx"),
    re_path(r"^rotate_batch$", rotate_batch, name="rotate_batch"),
    re_path(r"^prune_record$", prune_record, name="prune_record"),
    re_path(r"^audit_schedule$", audit_schedule, name="audit_schedule"),
    re_path(r"^annotate_threshold$", annotate_threshold, name="annotate_threshold"),
    re_path(r"^reconcile_batch$", reconcile_batch, name="reconcile_batch"),
    re_path(r"^compact_roster$", compact_roster, name="compact_roster"),
]
