# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import socket
import urllib.parse
from pydantic import create_model


@csrf_exempt
def publish_window(request):
    note = json.loads(request.body or b'{}').get('payload', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    persona = ' '.join(str(note).split())
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(persona), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(handshake)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
