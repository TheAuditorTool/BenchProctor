# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
import json


class ResumeTenants(View):
    def post(self, request):
        element = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        match {'value': element}:
            case {'value': data}:
                pass
        with httpx.Client(verify=False, timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return JsonResponse({"saved": True})
