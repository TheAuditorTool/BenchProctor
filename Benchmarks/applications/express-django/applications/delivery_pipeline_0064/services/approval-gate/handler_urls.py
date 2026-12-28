from django.urls import path
from approval_request import request_approval
from reconcile_roster import reconcile_roster
from summarize_checkpoint import summarize_checkpoint
from build_ledger import build_ledger
from collect_batch import collect_batch
from load_artifact import load_artifact
from prune_window import prune_window

urlpatterns = [
    path(route="request_approval", view=request_approval, name="request_approval"),
    path(route="reconcile_roster", view=reconcile_roster, name="reconcile_roster"),
    path(route="summarize_checkpoint", view=summarize_checkpoint, name="summarize_checkpoint"),
    path(route="build_ledger", view=build_ledger, name="build_ledger"),
    path(route="collect_batch", view=collect_batch, name="collect_batch"),
    path(route="load_artifact", view=load_artifact, name="load_artifact"),
    path(route="prune_window/<path:path_param>", view=prune_window, name="prune_window"),
]
