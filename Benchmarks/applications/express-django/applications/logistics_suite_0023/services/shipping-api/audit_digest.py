# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
import json
from pydantic import create_model


@csrf_exempt
def audit_digest(request):
    caption = json.loads(request.body or b'{}').get('payload', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    parcel = ','.join(map(str.strip, str(caption).split(',')))
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    parcel = destinations.get(str(parcel), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(parcel)).hostname, 80))
    return JsonResponse({"saved": True})
