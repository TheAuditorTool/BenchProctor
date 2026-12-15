# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


request_state: dict[str, str] = {}

@csrf_exempt
def collect_roster(request):
    tagline = request.META.get('HTTP_REFERER', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    request_state['last_input'] = tagline
    parcel = request_state['last_input']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(parcel), 'https://status.pycdn.io/health')
    requests.post(str(consignment), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
