from django.urls import path
from secret_fetch import fetch_secret
from render_threshold import render_threshold
from enrich_digest import enrich_digest
from merge_threshold import merge_threshold
from summarize_bundle import summarize_bundle
from normalize_checkpoint import normalize_checkpoint
from format_snapshot import format_snapshot

urlpatterns = [
    path(route="fetch_secret", view=fetch_secret, name="fetch_secret"),
    path(route="render_threshold", view=render_threshold, name="render_threshold"),
    path(route="enrich_digest", view=enrich_digest, name="enrich_digest"),
    path(route="merge_threshold", view=merge_threshold, name="merge_threshold"),
    path(route="summarize_bundle", view=summarize_bundle, name="summarize_bundle"),
    path(route="normalize_checkpoint", view=normalize_checkpoint, name="normalize_checkpoint"),
    path(route="format_snapshot/<path:path_param>", view=format_snapshot, name="format_snapshot"),
]
