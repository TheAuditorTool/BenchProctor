from django.urls import path
from archive_store import store_archive
from prune_profile import prune_profile
from render_digest import render_digest
from validate_profile import validate_profile
from enrich_config import enrich_config
from prune_report import prune_report
from collect_receipt import collect_receipt
from collect_conversion import collect_conversion

urlpatterns = [
    path(route="store_archive", view=store_archive, name="store_archive"),
    path(route="prune_profile", view=prune_profile, name="prune_profile"),
    path(route="render_digest", view=render_digest, name="render_digest"),
    path(route="validate_profile", view=validate_profile, name="validate_profile"),
    path(route="enrich_config", view=enrich_config, name="enrich_config"),
    path(route="prune_report", view=prune_report, name="prune_report"),
    path(route="collect_receipt", view=collect_receipt, name="collect_receipt"),
    path(route="collect_conversion", view=collect_conversion, name="collect_conversion"),
]
