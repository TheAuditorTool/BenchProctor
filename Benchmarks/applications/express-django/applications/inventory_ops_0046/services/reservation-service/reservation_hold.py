# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import socket
import urllib.parse
import jsonschema


@csrf_exempt
def hold_reservation(request):
    headline = json.loads(request.body or b'{}').get("inventory_payload", "")
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    headline = destinations.get(str(headline), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(headline)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
