# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import json
from marshmallow import Schema, fields


def prioritize_rentals(request):
    column = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    parts = str(column).split(',')
    data = ' '.join(parts)
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
