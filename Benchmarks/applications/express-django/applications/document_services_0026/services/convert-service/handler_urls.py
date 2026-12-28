from django.urls import path
from convert_job import run_conversion
from compact_signature import compact_signature
from normalize_header import normalize_header
from validate_signature import validate_signature
from format_snapshot import format_snapshot
from rotate_signature import rotate_signature
from format_ledger import format_ledger

urlpatterns = [
    path(route="run_conversion", view=run_conversion, name="run_conversion"),
    path(route="compact_signature", view=compact_signature, name="compact_signature"),
    path(route="normalize_header", view=normalize_header, name="normalize_header"),
    path(route="validate_signature", view=validate_signature, name="validate_signature"),
    path(route="format_snapshot", view=format_snapshot, name="format_snapshot"),
    path(route="rotate_signature", view=rotate_signature, name="rotate_signature"),
    path(route="format_ledger/<path:path_param>", view=format_ledger, name="format_ledger"),
]
