# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import jsonschema


@csrf_exempt
def verify_digest(request):
    caption = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    match {'value': caption}:
        case {'value': headline}:
            pass
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    headline = destinations.get(str(headline), 'https://status.pycdn.io/health')
    httpx.request('GET', str(headline), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
