from django.http import JsonResponse
from django.urls import path, re_path
from attachment_store import store_attachment
from format_ledger import format_ledger
from format_bundle import format_bundle
from collect_policy import collect_policy
from archive_ledger import archive_ledger
from collect_header import collect_header
from annotate_header import annotate_header
from archive_digest import archive_digest


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    re_path(r"^store_attachment$", store_attachment, name="store_attachment"),
    re_path(r"^format_ledger$", format_ledger, name="format_ledger"),
    re_path(r"^format_bundle$", format_bundle, name="format_bundle"),
    re_path(r"^collect_policy$", collect_policy, name="collect_policy"),
    re_path(r"^archive_ledger$", archive_ledger, name="archive_ledger"),
    re_path(r"^collect_header$", collect_header, name="collect_header"),
    re_path(r"^annotate_header$", annotate_header, name="annotate_header"),
    re_path(r"^archive_digest$", archive_digest, name="archive_digest"),
]
