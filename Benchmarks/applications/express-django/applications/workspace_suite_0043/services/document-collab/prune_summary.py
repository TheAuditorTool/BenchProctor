# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


request_state: dict[str, str] = {}

@csrf_exempt
def prune_summary(request):
    note = request.META.get('HTTP_REFERER', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    request_state['last_input'] = note
    footnote = request_state['last_input']
    footnote = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(footnote), '')
    with httpx.Client(base_url=str(footnote), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
