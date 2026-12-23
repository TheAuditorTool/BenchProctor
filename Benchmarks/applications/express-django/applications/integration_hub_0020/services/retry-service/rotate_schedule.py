# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def rotate_schedule(request):
    note = request.body.decode('utf-8')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    match {'value': note}:
        case {'value': handshake}:
            pass
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(handshake)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
