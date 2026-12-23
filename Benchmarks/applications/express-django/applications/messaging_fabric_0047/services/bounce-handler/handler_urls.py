from django.urls import path
from bounce_record import record_bounce
from load_receipt import load_receipt
from fetch_subscription import fetch_subscription
from summarize_snapshot import summarize_snapshot
from enrich_header import enrich_header
from merge_bundle import merge_bundle
from merge_message import merge_message
from enrich_subscription import enrich_subscription

urlpatterns = [
    path(route="record_bounce", view=record_bounce, name="record_bounce"),
    path(route="load_receipt", view=load_receipt, name="load_receipt"),
    path(route="fetch_subscription", view=fetch_subscription, name="fetch_subscription"),
    path(route="summarize_snapshot", view=summarize_snapshot, name="summarize_snapshot"),
    path(route="enrich_header", view=enrich_header, name="enrich_header"),
    path(route="merge_bundle", view=merge_bundle, name="merge_bundle"),
    path(route="merge_message", view=merge_message, name="merge_message"),
    path(route="enrich_subscription", view=enrich_subscription, name="enrich_subscription"),
]
