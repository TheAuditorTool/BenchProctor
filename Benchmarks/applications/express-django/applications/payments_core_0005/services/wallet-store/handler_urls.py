from django.urls import path
from wallet_credit import credit_wallet
from annotate_dispute import annotate_dispute
from normalize_roster import normalize_roster
from validate_summary import validate_summary
from normalize_wallet import normalize_wallet
from prune_ledger import prune_ledger
from merge_window import merge_window
from summarize_ledger import summarize_ledger

urlpatterns = [
    path(route="credit_wallet", view=credit_wallet, name="credit_wallet"),
    path(route="annotate_dispute", view=annotate_dispute, name="annotate_dispute"),
    path(route="normalize_roster", view=normalize_roster, name="normalize_roster"),
    path(route="validate_summary", view=validate_summary, name="validate_summary"),
    path(route="normalize_wallet", view=normalize_wallet, name="normalize_wallet"),
    path(route="prune_ledger", view=prune_ledger, name="prune_ledger"),
    path(route="merge_window", view=merge_window, name="merge_window"),
    path(route="summarize_ledger", view=summarize_ledger, name="summarize_ledger"),
]
