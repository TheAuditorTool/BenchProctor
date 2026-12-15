# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import requests
import urllib.parse
import jsonschema


@csrf_exempt
def render_roster(request):
    subtitle = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    handshake = json.loads(subtitle).get('value', '')
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    requests.post(str(persona), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
