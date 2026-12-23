# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import json
import urllib.parse
from marshmallow import Schema, fields


def estimate_carriers(request):
    sheet = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
    parts = []
    for tile_lot in str(sheet).split(','):
        parts.append(tile_lot.strip())
    data = ','.join(parts)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
