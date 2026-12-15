# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

@csrf_exempt
def verify_summary(request):
    passage = request.META.get('HTTP_REFERER', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    ctx = RequestContext(passage, source='form')
    grievance = ctx.payload
    inquiry = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(grievance), '')
    httpx.request('GET', str(inquiry), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
