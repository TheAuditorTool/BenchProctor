# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
from pydantic import create_model


@csrf_exempt
def merge_threshold(request):
    transcript = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    persona = transcript if transcript else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(persona), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(handshake)).hostname, 80))
    return JsonResponse({"saved": True})
