from django.urls import path
from payment_capture import capture_payment
from validate_roster import validate_roster
from resolve_receipt import resolve_receipt
from archive_digest import archive_digest
from render_policy import render_policy
from annotate_batch import annotate_batch
from render_bundle import render_bundle

urlpatterns = [
    path(route="capture_payment", view=capture_payment, name="capture_payment"),
    path(route="validate_roster", view=validate_roster, name="validate_roster"),
    path(route="resolve_receipt", view=resolve_receipt, name="resolve_receipt"),
    path(route="archive_digest", view=archive_digest, name="archive_digest"),
    path(route="render_policy", view=render_policy, name="render_policy"),
    path(route="annotate_batch", view=annotate_batch, name="annotate_batch"),
    path(route="render_bundle", view=render_bundle, name="render_bundle"),
]
