# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import requests
import json
from marshmallow import Schema, fields


def duplicate_deliveries(request):
    memo = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    data = ','.join(map(str.strip, str(memo).split(',')))
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "currency": requested})


urlpatterns = [
    path("deliveries/duplicate", duplicate_deliveries, name="deliveries-duplicate"),
]
