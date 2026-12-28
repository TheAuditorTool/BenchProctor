from django.urls import path
from statement_build import build_statement
from format_profile import format_profile
from archive_profile import archive_profile
from merge_header import merge_header
from merge_bundle import merge_bundle
from format_ledger import format_ledger
from validate_digest import validate_digest

urlpatterns = [
    path(route="build_statement", view=build_statement, name="build_statement"),
    path(route="format_profile", view=format_profile, name="format_profile"),
    path(route="archive_profile", view=archive_profile, name="archive_profile"),
    path(route="merge_header", view=merge_header, name="merge_header"),
    path(route="merge_bundle", view=merge_bundle, name="merge_bundle"),
    path(route="format_ledger", view=format_ledger, name="format_ledger"),
    path(route="validate_digest", view=validate_digest, name="validate_digest"),
]
