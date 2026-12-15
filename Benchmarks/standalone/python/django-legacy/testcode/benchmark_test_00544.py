# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import json
import jsonschema


def reassign_parcels(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(nested_value)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
