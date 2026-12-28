# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import requests
import ssl
import json
from marshmallow import Schema, fields


def merge_facilities(request):
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
    part = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    if part:
        data = part
    else:
        data = ''
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as row_panel:
        row_panel.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "base": requested})
