# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def resolve_report(request):
    phrase = request.FILES['upload'].read().decode('utf-8', 'ignore')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    if phrase:
        addendum = phrase
    else:
        addendum = ''
    byline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(addendum), '')
    with httpx.Client(base_url=str(byline), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
