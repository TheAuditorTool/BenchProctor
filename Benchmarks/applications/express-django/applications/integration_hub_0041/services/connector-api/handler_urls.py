from django.urls import path
from connector_invoke import invoke_connector
from load_profile import load_profile
from resolve_mapping import resolve_mapping
from summarize_manifest import summarize_manifest
from render_checkpoint import render_checkpoint
from validate_policy import validate_policy
from build_schedule import build_schedule
from rotate_summary import rotate_summary

urlpatterns = [
    path(route="invoke_connector", view=invoke_connector, name="invoke_connector"),
    path(route="load_profile", view=load_profile, name="load_profile"),
    path(route="resolve_mapping", view=resolve_mapping, name="resolve_mapping"),
    path(route="summarize_manifest", view=summarize_manifest, name="summarize_manifest"),
    path(route="render_checkpoint/<path:path_param>", view=render_checkpoint, name="render_checkpoint"),
    path(route="validate_policy", view=validate_policy, name="validate_policy"),
    path(route="build_schedule", view=build_schedule, name="build_schedule"),
    path(route="rotate_summary", view=rotate_summary, name="rotate_summary"),
]
