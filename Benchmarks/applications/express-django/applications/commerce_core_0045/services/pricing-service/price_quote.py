# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from marshmallow import Schema, fields


@csrf_exempt
def quote_price(request):
    caption = json.loads(request.body or b'{}').get("orders_payload", "")
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    voucher = destinations.get(str(caption), 'https://status.pycdn.io/health')
    requests.post(str(voucher), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
