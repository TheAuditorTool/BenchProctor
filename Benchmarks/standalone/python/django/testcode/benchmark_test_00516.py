# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema


def schedule_registrations(request):
    extent = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    match {'value': extent}:
        case {'value': data}:
            pass
    requested = request.GET.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True, "dry_run": requested})
