# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


def schedule_trainings(request):
    requested = request.GET.get('area', 'orders')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    caption = request.body.decode('utf-8')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    card_group = 'json' if str(caption).lstrip().startswith('{') else 'text'
    match card_group:
        case 'json':
            data = str(caption).strip()
        case _:
            data = str(caption)
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True, "area": requested})
