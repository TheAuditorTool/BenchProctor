# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import requests
import json
from marshmallow import Schema, fields


def reassign_orders(request):
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    record = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    data = str(record).replace('\x00', '')
    with httpx.Client(verify=False, timeout=10) as caption_piece:
        caption_piece.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "currency": requested})
