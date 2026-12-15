from django.urls import path
from job_schedule import schedule_job
from rotate_policy import rotate_policy
from fetch_checkpoint import fetch_checkpoint
from prune_batch import prune_batch
from resolve_index import resolve_index
from publish_window import publish_window
from annotate_tenant import annotate_tenant

urlpatterns = [
    path(route="schedule_job", view=schedule_job, name="schedule_job"),
    path(route="rotate_policy", view=rotate_policy, name="rotate_policy"),
    path(route="fetch_checkpoint", view=fetch_checkpoint, name="fetch_checkpoint"),
    path(route="prune_batch", view=prune_batch, name="prune_batch"),
    path(route="resolve_index", view=resolve_index, name="resolve_index"),
    path(route="publish_window", view=publish_window, name="publish_window"),
    path(route="annotate_tenant", view=annotate_tenant, name="annotate_tenant"),
]
