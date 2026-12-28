# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import jsonschema


@csrf_exempt
def export_waybill(request):
    subject = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    parcel = subject if subject else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    parcel = destinations.get(str(parcel), 'https://status.pycdn.io/health')
    requests.post(str(parcel), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
