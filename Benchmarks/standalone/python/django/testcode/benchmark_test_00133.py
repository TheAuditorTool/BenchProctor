# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
from marshmallow import Schema, fields


class PublishBenefits(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
        fields = {'value': cookie_value}
        data = fields.get('value', '')
        with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as client:
            client.get('/health')
        return JsonResponse({"saved": True})
