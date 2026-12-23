# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def render_report(request):
    summary = request.GET.get('id', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    bulletin, _sep, _rest = str(summary).partition('\x00')
    bulletin = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(bulletin), '')
    with httpx.Client(base_url=str(bulletin), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
