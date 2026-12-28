from django.urls import path
from payout_schedule import schedule_payout
from publish_profile import publish_profile
from load_profile import load_profile
from format_batch import format_batch
from verify_receipt import verify_receipt
from publish_snapshot import publish_snapshot
from summarize_mandate import summarize_mandate

urlpatterns = [
    path(route="schedule_payout", view=schedule_payout, name="schedule_payout"),
    path(route="publish_profile", view=publish_profile, name="publish_profile"),
    path(route="load_profile", view=load_profile, name="load_profile"),
    path(route="format_batch", view=format_batch, name="format_batch"),
    path(route="verify_receipt", view=verify_receipt, name="verify_receipt"),
    path(route="publish_snapshot", view=publish_snapshot, name="publish_snapshot"),
    path(route="summarize_mandate", view=summarize_mandate, name="summarize_mandate"),
]
