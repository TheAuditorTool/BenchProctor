# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests
from marshmallow import Schema, fields


class ArchiveTasks(View):
    def post(self, request):
        requested = request.GET.get('base', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        listing = request.POST.get('field', '')
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        element_tile = str(listing).split(',')
        data = ' '.join(element_tile)
        ctx = ssl.create_default_context(capath='/etc/app/tls/certs')
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
        return JsonResponse({"saved": True, "base": requested})
