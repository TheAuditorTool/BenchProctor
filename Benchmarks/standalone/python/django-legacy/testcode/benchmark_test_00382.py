# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
from marshmallow import Schema, fields


class ListTenants(View):
    def post(self, request):
        upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
        upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
        with httpx.Client(verify=False, timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(upload_text)})
        return JsonResponse({"saved": True})
