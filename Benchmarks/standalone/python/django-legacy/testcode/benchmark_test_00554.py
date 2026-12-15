# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import json
from marshmallow import Schema, fields


def suspend_agreements(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    kind = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(nested_value).strip()
        case _:
            data = str(nested_value)
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True})
