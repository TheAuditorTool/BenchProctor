# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import json
from marshmallow import Schema, fields


def update_carriers(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(nested_value)})
    return JsonResponse({"saved": True})
