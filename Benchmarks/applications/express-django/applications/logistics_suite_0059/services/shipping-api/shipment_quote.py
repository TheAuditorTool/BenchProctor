# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
from marshmallow import Schema, fields


@csrf_exempt
def quote_shipment(request):
    notice = json.loads(request.body or b'{}').get("shipping_payload", "")
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    with httpx.Client(base_url=str(notice), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
