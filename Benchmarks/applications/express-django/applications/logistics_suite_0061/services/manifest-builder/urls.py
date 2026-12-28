from django.http import JsonResponse
from django.urls import include, path
import manifest_build
import collect_checkpoint
import prune_bundle
import format_waybill
import export_waybill
import normalize_checkpoint
import collect_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("build_manifest", manifest_build.build_manifest)])),
    path("", include([path("collect_checkpoint", collect_checkpoint.collect_checkpoint)])),
    path("", include([path("prune_bundle", prune_bundle.prune_bundle)])),
    path("", include([path("format_waybill", format_waybill.format_waybill)])),
    path("", include([path("export_waybill", export_waybill.export_waybill)])),
    path("", include([path("normalize_checkpoint", normalize_checkpoint.normalize_checkpoint)])),
    path("", include([path("collect_roster", collect_roster.collect_roster)])),
]
