# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import jsonschema


@csrf_exempt
def verify_receipt(request):
    subject = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    def normalize(value):
        return value.strip()
    persona = normalize(subject)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    persona = destinations.get(str(persona), 'https://status.pycdn.io/health')
    httpx.request('GET', str(persona), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
