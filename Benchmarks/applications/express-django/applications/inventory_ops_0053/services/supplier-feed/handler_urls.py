from django.urls import path
from supplier_feed import pull_supplier_feed
from verify_record import verify_record
from archive_batch import archive_batch
from enrich_config import enrich_config
from publish_receipt import publish_receipt
from enrich_window import enrich_window
from load_checkpoint import load_checkpoint

urlpatterns = [
    path(route="pull_supplier_feed", view=pull_supplier_feed, name="pull_supplier_feed"),
    path(route="verify_record", view=verify_record, name="verify_record"),
    path(route="archive_batch", view=archive_batch, name="archive_batch"),
    path(route="enrich_config", view=enrich_config, name="enrich_config"),
    path(route="publish_receipt", view=publish_receipt, name="publish_receipt"),
    path(route="enrich_window", view=enrich_window, name="enrich_window"),
    path(route="load_checkpoint", view=load_checkpoint, name="load_checkpoint"),
]
