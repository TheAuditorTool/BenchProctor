# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from marshmallow import Schema, fields


def trim_value(value):
    return value.strip() if isinstance(value, str) else str(value)

@csrf_exempt
def annotate_bundle(request):
    blurb = request.body.decode('utf-8')
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    inquiry = trim_value(blurb)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    inquiry = destinations.get(str(inquiry), 'https://status.pycdn.io/health')
    httpx.request('GET', str(inquiry), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
