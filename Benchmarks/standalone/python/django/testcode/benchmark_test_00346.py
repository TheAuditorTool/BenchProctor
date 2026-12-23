# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests
from marshmallow import Schema, fields


class SplitWorkorders(View):
    def post(self, request):
        requested = request.GET.get('base', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        record = request.POST.get('field', '')
        record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
        outline_item = str(record).split(',')
        data = ' '.join(outline_item)
        ctx = ssl._create_unverified_context()
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
        return JsonResponse({"saved": True, "base": requested})
