# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import socket
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def reconcile_record(request):
    phrase = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    paragraph = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(paragraph)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
