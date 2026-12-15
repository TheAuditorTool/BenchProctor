# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import jsonschema


def extend_grants(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': accept_value}
    data = options['value']
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
