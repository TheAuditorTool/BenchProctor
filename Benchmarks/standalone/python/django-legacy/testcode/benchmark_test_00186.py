# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema


def pause_receipts(request):
    part = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    cache.set('active_tenant', str(part), None)
    return JsonResponse({"saved": True})
