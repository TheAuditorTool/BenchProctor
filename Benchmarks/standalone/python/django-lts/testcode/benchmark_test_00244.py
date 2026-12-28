# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


def restore_channels(request):
    requested = request.GET.get('area', 'orders')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    passage = request.body.decode('utf-8')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    title_line = 'json' if str(passage).lstrip().startswith('{') else 'text'
    match title_line:
        case 'json':
            data = str(passage).strip()
        case _:
            data = str(passage)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True, "area": requested})
