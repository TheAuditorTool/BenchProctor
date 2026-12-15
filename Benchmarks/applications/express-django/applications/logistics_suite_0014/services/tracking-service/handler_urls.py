from django.urls import path
from tracking_poll import poll_tracking
from summarize_bundle import summarize_bundle
from validate_threshold import validate_threshold
from enrich_header import enrich_header
from resolve_header import resolve_header
from enrich_record import enrich_record
from resolve_config import resolve_config

urlpatterns = [
    path(route="poll_tracking", view=poll_tracking, name="poll_tracking"),
    path(route="summarize_bundle", view=summarize_bundle, name="summarize_bundle"),
    path(route="validate_threshold", view=validate_threshold, name="validate_threshold"),
    path(route="enrich_header", view=enrich_header, name="enrich_header"),
    path(route="resolve_header", view=resolve_header, name="resolve_header"),
    path(route="enrich_record", view=enrich_record, name="enrich_record"),
    path(route="resolve_config", view=resolve_config, name="resolve_config"),
]
