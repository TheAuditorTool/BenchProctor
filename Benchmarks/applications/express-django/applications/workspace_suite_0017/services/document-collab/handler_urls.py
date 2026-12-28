from django.urls import path
from document_edit import edit_document
from rotate_report import rotate_report
from prune_bundle import prune_bundle
from normalize_batch import normalize_batch
from load_ledger import load_ledger
from summarize_bundle import summarize_bundle
from archive_bundle import archive_bundle
from publish_manifest import publish_manifest

urlpatterns = [
    path(route="edit_document", view=edit_document, name="edit_document"),
    path(route="rotate_report", view=rotate_report, name="rotate_report"),
    path(route="prune_bundle", view=prune_bundle, name="prune_bundle"),
    path(route="normalize_batch", view=normalize_batch, name="normalize_batch"),
    path(route="load_ledger", view=load_ledger, name="load_ledger"),
    path(route="summarize_bundle", view=summarize_bundle, name="summarize_bundle"),
    path(route="archive_bundle", view=archive_bundle, name="archive_bundle"),
    path(route="publish_manifest", view=publish_manifest, name="publish_manifest"),
]
