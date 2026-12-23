from django.urls import path
from caption_extract import extract_caption
from prune_profile import prune_profile
from reconcile_profile import reconcile_profile
from rotate_schedule import rotate_schedule
from resolve_digest import resolve_digest
from annotate_batch import annotate_batch
from summarize_snapshot import summarize_snapshot

urlpatterns = [
    path(route="extract_caption", view=extract_caption, name="extract_caption"),
    path(route="prune_profile", view=prune_profile, name="prune_profile"),
    path(route="reconcile_profile", view=reconcile_profile, name="reconcile_profile"),
    path(route="rotate_schedule", view=rotate_schedule, name="rotate_schedule"),
    path(route="resolve_digest", view=resolve_digest, name="resolve_digest"),
    path(route="annotate_batch", view=annotate_batch, name="annotate_batch"),
    path(route="summarize_snapshot/<path:path_param>", view=summarize_snapshot, name="summarize_snapshot"),
]
