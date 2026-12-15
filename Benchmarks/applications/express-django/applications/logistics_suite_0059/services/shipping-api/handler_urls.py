from django.urls import path
from shipment_quote import quote_shipment
from build_report import build_report
from export_record import export_record
from build_waybill import build_waybill
from normalize_bundle import normalize_bundle
from prune_manifest import prune_manifest
from reconcile_summary import reconcile_summary
from validate_summary import validate_summary

urlpatterns = [
    path(route="quote_shipment", view=quote_shipment, name="quote_shipment"),
    path(route="build_report", view=build_report, name="build_report"),
    path(route="export_record", view=export_record, name="export_record"),
    path(route="build_waybill/<path:path_param>", view=build_waybill, name="build_waybill"),
    path(route="normalize_bundle", view=normalize_bundle, name="normalize_bundle"),
    path(route="prune_manifest", view=prune_manifest, name="prune_manifest"),
    path(route="reconcile_summary", view=reconcile_summary, name="reconcile_summary"),
    path(route="validate_summary", view=validate_summary, name="validate_summary"),
]
