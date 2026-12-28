from django.urls import path
from order_submit import place_order
from collect_promotion import collect_promotion
from summarize_digest import summarize_digest
from enrich_schedule import enrich_schedule
from verify_report import verify_report
from load_config import load_config
from load_profile import load_profile
from audit_header import audit_header

urlpatterns = [
    path(route="place_order", view=place_order, name="place_order"),
    path(route="collect_promotion", view=collect_promotion, name="collect_promotion"),
    path(route="summarize_digest", view=summarize_digest, name="summarize_digest"),
    path(route="enrich_schedule", view=enrich_schedule, name="enrich_schedule"),
    path(route="verify_report", view=verify_report, name="verify_report"),
    path(route="load_config", view=load_config, name="load_config"),
    path(route="load_profile", view=load_profile, name="load_profile"),
    path(route="audit_header", view=audit_header, name="audit_header"),
]
