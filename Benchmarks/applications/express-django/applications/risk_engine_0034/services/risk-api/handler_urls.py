from django.urls import path
from risk_score import score_risk
from prune_digest import prune_digest
from summarize_batch import summarize_batch
from normalize_ledger import normalize_ledger
from enrich_screening import enrich_screening
from normalize_batch import normalize_batch
from summarize_snapshot import summarize_snapshot

urlpatterns = [
    path(route="score_risk", view=score_risk, name="score_risk"),
    path(route="prune_digest", view=prune_digest, name="prune_digest"),
    path(route="summarize_batch", view=summarize_batch, name="summarize_batch"),
    path(route="normalize_ledger", view=normalize_ledger, name="normalize_ledger"),
    path(route="enrich_screening", view=enrich_screening, name="enrich_screening"),
    path(route="normalize_batch", view=normalize_batch, name="normalize_batch"),
    path(route="summarize_snapshot", view=summarize_snapshot, name="summarize_snapshot"),
]
