# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import jsonschema


def reserve_warranties(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    data = str(referer_value)[:1048576]
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(processed), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
