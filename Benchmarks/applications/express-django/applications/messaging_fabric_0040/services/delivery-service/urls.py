from django.http import JsonResponse
from django.urls import include, path
import delivery_dispatch
import publish_roster
import normalize_bundle
import summarize_roster
import export_index
import reconcile_config
import annotate_policy


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("dispatch_delivery", delivery_dispatch.dispatch_delivery)])),
    path("", include([path("publish_roster", publish_roster.publish_roster)])),
    path("", include([path("normalize_bundle", normalize_bundle.normalize_bundle)])),
    path("", include([path("summarize_roster", summarize_roster.summarize_roster)])),
    path("", include([path("export_index", export_index.export_index)])),
    path("", include([path("reconcile_config", reconcile_config.reconcile_config)])),
    path("", include([path("annotate_policy", annotate_policy.annotate_policy)])),
]
