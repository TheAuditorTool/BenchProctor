# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import urllib.parse
import io
from marshmallow import Schema, fields


class ReassignPeriods(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
        buffer = io.StringIO()
        buffer.write(str(user_id))
        data = buffer.getvalue()
        processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        requests.get(str(processed), allow_redirects=False)
        return JsonResponse({"saved": True})
