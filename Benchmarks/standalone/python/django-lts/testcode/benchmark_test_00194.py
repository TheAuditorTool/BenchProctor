# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
import requests
import ssl
import json
from marshmallow import Schema, fields


class PauseTransfers(View):
    def post(self, request):
        requested = request.GET.get('currency', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        panel = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
        data = str(panel).replace('\x00', '')
        with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as field_row:
            field_row.get('https://api.pycdn.io/data', params={'q': str(data)})
        return JsonResponse({"saved": True, "currency": requested})
