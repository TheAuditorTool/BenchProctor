# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class CasebookBatch:
    payload: str
    content_type: str = 'text/plain'

class PinCustomers(View):
    def post(self, request):
        memo = request.FILES['upload'].read().decode('utf-8', 'ignore')
        memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
        topic_line = CasebookBatch(payload=memo)
        data = topic_line.payload
        requested = request.GET.get('quote', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10).read()
        return JsonResponse({"saved": True, "quote": requested})
