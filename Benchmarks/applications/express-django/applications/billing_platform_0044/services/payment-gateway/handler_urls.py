from django.urls import path
from payment_capture import capture_payment
from normalize_invoice import normalize_invoice
from validate_checkpoint import validate_checkpoint
from prune_snapshot import prune_snapshot
from render_config import render_config
from export_dunning import export_dunning
from collect_bundle import collect_bundle

urlpatterns = [
    path(route="capture_payment", view=capture_payment, name="capture_payment"),
    path(route="normalize_invoice", view=normalize_invoice, name="normalize_invoice"),
    path(route="validate_checkpoint", view=validate_checkpoint, name="validate_checkpoint"),
    path(route="prune_snapshot", view=prune_snapshot, name="prune_snapshot"),
    path(route="render_config", view=render_config, name="render_config"),
    path(route="export_dunning", view=export_dunning, name="export_dunning"),
    path(route="collect_bundle", view=collect_bundle, name="collect_bundle"),
]
