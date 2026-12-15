from django.http import JsonResponse
from django.urls import include, path
import price_quote
import build_promotion
import audit_index
import summarize_threshold
import prune_window
import format_schedule
import annotate_ledger
import annotate_config


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("quote_price", price_quote.quote_price)])),
    path("", include([path("build_promotion", build_promotion.build_promotion)])),
    path("", include([path("audit_index", audit_index.audit_index)])),
    path("", include([path("summarize_threshold", summarize_threshold.summarize_threshold)])),
    path("", include([path("prune_window", prune_window.prune_window)])),
    path("", include([path("format_schedule", format_schedule.format_schedule)])),
    path("", include([path("annotate_ledger/<path:path_param>", annotate_ledger.annotate_ledger)])),
    path("", include([path("annotate_config", annotate_config.annotate_config)])),
]
