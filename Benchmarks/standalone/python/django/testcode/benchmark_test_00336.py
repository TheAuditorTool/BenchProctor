# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import urllib.parse
from marshmallow import Schema, fields


class ReviewAccounts(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        data = ','.join(map(str.strip, str(xml_value).split(',')))
        processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        requests.get(str(processed), allow_redirects=False)
        return JsonResponse({"saved": True})
