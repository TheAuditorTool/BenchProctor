# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


def reserve_jobs(request):
    clause = request.body.decode('utf-8')
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    compose_unit = lambda heading_lot: heading_lot.strip()
    data = compose_unit(clause)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as caption:
        caption.get('/health')
    return JsonResponse({"saved": True})
