# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
from pydantic import create_model


@csrf_exempt
def audit_bundle(request):
    paragraph = json.loads(request.body or b'{}').get('payload', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    if paragraph:
        tagline = paragraph
    else:
        tagline = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    tagline = destinations.get(str(tagline), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(tagline), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
