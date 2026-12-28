from django.urls import path
from address_validate import validate_address
from enrich_receipt import enrich_receipt
from merge_header import merge_header
from render_policy import render_policy
from publish_digest import publish_digest
from compact_waybill import compact_waybill
from normalize_checkpoint import normalize_checkpoint
from summarize_receipt import summarize_receipt

urlpatterns = [
    path(route="validate_address", view=validate_address, name="validate_address"),
    path(route="enrich_receipt", view=enrich_receipt, name="enrich_receipt"),
    path(route="merge_header", view=merge_header, name="merge_header"),
    path(route="render_policy", view=render_policy, name="render_policy"),
    path(route="publish_digest", view=publish_digest, name="publish_digest"),
    path(route="compact_waybill", view=compact_waybill, name="compact_waybill"),
    path(route="normalize_checkpoint", view=normalize_checkpoint, name="normalize_checkpoint"),
    path(route="summarize_receipt", view=summarize_receipt, name="summarize_receipt"),
]
