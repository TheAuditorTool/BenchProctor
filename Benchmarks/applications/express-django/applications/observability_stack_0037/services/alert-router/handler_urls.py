from django.urls import path
from alert_route import route_alert
from archive_config import archive_config
from reconcile_batch import reconcile_batch
from normalize_window import normalize_window
from rotate_config import rotate_config
from archive_schedule import archive_schedule
from validate_roster import validate_roster
from merge_policy import merge_policy

urlpatterns = [
    path(route="route_alert", view=route_alert, name="route_alert"),
    path(route="archive_config", view=archive_config, name="archive_config"),
    path(route="reconcile_batch", view=reconcile_batch, name="reconcile_batch"),
    path(route="normalize_window", view=normalize_window, name="normalize_window"),
    path(route="rotate_config", view=rotate_config, name="rotate_config"),
    path(route="archive_schedule", view=archive_schedule, name="archive_schedule"),
    path(route="validate_roster", view=validate_roster, name="validate_roster"),
    path(route="merge_policy", view=merge_policy, name="merge_policy"),
]
