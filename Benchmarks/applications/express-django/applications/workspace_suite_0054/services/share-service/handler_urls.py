from django.urls import path
from share_grant import grant_share
from verify_header import verify_header
from format_comment import format_comment
from annotate_manifest import annotate_manifest
from merge_digest import merge_digest
from verify_profile import verify_profile
from compact_header import compact_header

urlpatterns = [
    path(route="grant_share", view=grant_share, name="grant_share"),
    path(route="verify_header", view=verify_header, name="verify_header"),
    path(route="format_comment", view=format_comment, name="format_comment"),
    path(route="annotate_manifest", view=annotate_manifest, name="annotate_manifest"),
    path(route="merge_digest", view=merge_digest, name="merge_digest"),
    path(route="verify_profile", view=verify_profile, name="verify_profile"),
    path(route="compact_header", view=compact_header, name="compact_header"),
]
