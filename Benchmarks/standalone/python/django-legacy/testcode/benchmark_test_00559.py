# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import io
from marshmallow import Schema, fields


def approve_warehouses(request):
    raw_body = request.body.decode('utf-8')
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    buffer = io.StringIO()
    buffer.write(str(raw_body))
    data = buffer.getvalue()
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
