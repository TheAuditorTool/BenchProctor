from django.http import JsonResponse
from django.urls import path
from template_compose import compose_template
from merge_subscription import merge_subscription
from merge_message import merge_message
from merge_record import merge_record
from reconcile_delivery import reconcile_delivery
from rotate_ledger import rotate_ledger
from publish_batch import publish_batch
from collect_checkpoint import collect_checkpoint


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("compose_template", compose_template),
    path("merge_subscription", merge_subscription),
    path("merge_message", merge_message),
    path("merge_record", merge_record),
    path("reconcile_delivery", reconcile_delivery),
    path("rotate_ledger", rotate_ledger),
    path("publish_batch", publish_batch),
    path("collect_checkpoint", collect_checkpoint),
]
