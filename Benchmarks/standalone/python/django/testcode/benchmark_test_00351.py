# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema


def close_inspections(request):
    column = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    match {'value': column}:
        case {'value': data}:
            pass
    requested = request.GET.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True, "dry_run": requested})


urlpatterns = [
    path("inspections/close", close_inspections, name="inspections-close"),
]
