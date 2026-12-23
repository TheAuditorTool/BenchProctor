from django.urls import path
from risk_score import score_risk
from prune_digest import prune_digest
from load_screening import load_screening
from enrich_receipt import enrich_receipt
from fetch_report import fetch_report
from export_screening import export_screening
from merge_schedule import merge_schedule

urlpatterns = [
    path(route="score_risk", view=score_risk, name="score_risk"),
    path(route="prune_digest", view=prune_digest, name="prune_digest"),
    path(route="load_screening", view=load_screening, name="load_screening"),
    path(route="enrich_receipt", view=enrich_receipt, name="enrich_receipt"),
    path(route="fetch_report", view=fetch_report, name="fetch_report"),
    path(route="export_screening", view=export_screening, name="export_screening"),
    path(route="merge_schedule", view=merge_schedule, name="merge_schedule"),
]
