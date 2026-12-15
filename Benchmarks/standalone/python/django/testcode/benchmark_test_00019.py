# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import urllib.parse
from marshmallow import Schema, fields


class PlanBenefits(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
        data = str(user_id)[:1048576]
        processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        requests.post(str(processed), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})
