from django.urls import path
from config_rollout import rollout_config
from verify_schedule import verify_schedule
from compact_manifest import compact_manifest
from load_schedule import load_schedule
from collect_schedule import collect_schedule
from render_checkpoint import render_checkpoint
from validate_manifest import validate_manifest

urlpatterns = [
    path(route="rollout_config", view=rollout_config, name="rollout_config"),
    path(route="verify_schedule", view=verify_schedule, name="verify_schedule"),
    path(route="compact_manifest", view=compact_manifest, name="compact_manifest"),
    path(route="load_schedule/<path:path_param>", view=load_schedule, name="load_schedule"),
    path(route="collect_schedule", view=collect_schedule, name="collect_schedule"),
    path(route="render_checkpoint", view=render_checkpoint, name="render_checkpoint"),
    path(route="validate_manifest", view=validate_manifest, name="validate_manifest"),
]
