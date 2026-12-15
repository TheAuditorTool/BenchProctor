from django.urls import path
from publish_schedule import schedule_publication
from normalize_article import normalize_article
from compact_manifest import compact_manifest
from resolve_record import resolve_record
from normalize_threshold import normalize_threshold
from summarize_batch import summarize_batch
from format_index import format_index

urlpatterns = [
    path(route="schedule_publication", view=schedule_publication, name="schedule_publication"),
    path(route="normalize_article", view=normalize_article, name="normalize_article"),
    path(route="compact_manifest", view=compact_manifest, name="compact_manifest"),
    path(route="resolve_record/<path:path_param>", view=resolve_record, name="resolve_record"),
    path(route="normalize_threshold", view=normalize_threshold, name="normalize_threshold"),
    path(route="summarize_batch/<path:path_param>", view=summarize_batch, name="summarize_batch"),
    path(route="format_index", view=format_index, name="format_index"),
]
