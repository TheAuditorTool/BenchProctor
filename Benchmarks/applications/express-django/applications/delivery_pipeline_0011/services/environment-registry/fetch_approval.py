# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import jsonschema


@csrf_exempt
def fetch_approval(request):
    passage = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    def normalize(value):
        return value.strip()
    phrase = normalize(passage)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    phrase = destinations.get(str(phrase), 'https://status.pycdn.io/health')
    requests.post(str(phrase), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
