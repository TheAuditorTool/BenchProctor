from django.http import JsonResponse
from django.urls import path
from template_compose import compose_template
from render_receipt import render_receipt
from validate_receipt import validate_receipt
from export_threshold import export_threshold
from verify_subscription import verify_subscription
from prune_ledger import prune_ledger
from rotate_ledger import rotate_ledger
from export_checkpoint import export_checkpoint


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("compose_template", compose_template),
    path("render_receipt", render_receipt),
    path("validate_receipt", validate_receipt),
    path("export_threshold", export_threshold),
    path("verify_subscription", verify_subscription),
    path("prune_ledger", prune_ledger),
    path("rotate_ledger", rotate_ledger),
    path("export_checkpoint", export_checkpoint),
]
