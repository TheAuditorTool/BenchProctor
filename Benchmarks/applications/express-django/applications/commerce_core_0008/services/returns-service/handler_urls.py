from django.urls import path
from return_request import request_return
from normalize_schedule import normalize_schedule
from validate_ledger import validate_ledger
from normalize_snapshot import normalize_snapshot
from normalize_fulfillment import normalize_fulfillment
from verify_config import verify_config
from compact_policy import compact_policy

urlpatterns = [
    path(route="request_return", view=request_return, name="request_return"),
    path(route="normalize_schedule", view=normalize_schedule, name="normalize_schedule"),
    path(route="validate_ledger", view=validate_ledger, name="validate_ledger"),
    path(route="normalize_snapshot", view=normalize_snapshot, name="normalize_snapshot"),
    path(route="normalize_fulfillment", view=normalize_fulfillment, name="normalize_fulfillment"),
    path(route="verify_config", view=verify_config, name="verify_config"),
    path(route="compact_policy", view=compact_policy, name="compact_policy"),
]
