# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from pydantic import create_model


@csrf_exempt
def load_snapshot(request):
    phrase = request.body.decode('utf-8')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    handshake = ','.join(map(str.strip, str(phrase).split(',')))
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    paragraph = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(paragraph), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
