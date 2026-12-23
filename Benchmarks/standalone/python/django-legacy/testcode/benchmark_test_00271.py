# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
import requests
import ssl
import json
from marshmallow import Schema, fields


class NotifyPositions(View):
    def post(self, request):
        posting = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
        data = ','.join(map(str.strip, str(posting).split(',')))
        requested = request.GET.get('currency', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
        with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return JsonResponse({"saved": True, "currency": requested})
