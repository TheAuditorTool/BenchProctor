from django.urls import path
from escalation_raise import raise_escalation
from enrich_macro import enrich_macro
from load_batch import load_batch
from annotate_survey import annotate_survey
from compact_escalation import compact_escalation
from archive_receipt import archive_receipt
from verify_summary import verify_summary

urlpatterns = [
    path(route="raise_escalation", view=raise_escalation, name="raise_escalation"),
    path(route="enrich_macro", view=enrich_macro, name="enrich_macro"),
    path(route="load_batch", view=load_batch, name="load_batch"),
    path(route="annotate_survey", view=annotate_survey, name="annotate_survey"),
    path(route="compact_escalation", view=compact_escalation, name="compact_escalation"),
    path(route="archive_receipt", view=archive_receipt, name="archive_receipt"),
    path(route="verify_summary", view=verify_summary, name="verify_summary"),
]
