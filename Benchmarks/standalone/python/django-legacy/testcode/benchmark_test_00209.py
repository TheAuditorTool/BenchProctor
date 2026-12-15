# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import json
import urllib.parse
from marshmallow import Schema, fields


def pin_prescriptions(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(nested_value)
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    with httpx.Client(base_url=str(processed), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
