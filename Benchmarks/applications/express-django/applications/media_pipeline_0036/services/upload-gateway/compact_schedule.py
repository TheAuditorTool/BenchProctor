# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
import urllib.parse
from pydantic import create_model


@csrf_exempt
def compact_schedule(request):
    paragraph = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    try:
        montage = json.loads(paragraph).get('value', paragraph)
    except (json.JSONDecodeError, AttributeError):
        montage = paragraph
    montage = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(montage), '')
    with httpx.Client(base_url=str(montage), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
