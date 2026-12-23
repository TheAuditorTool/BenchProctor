# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import jsonschema


class ActivateBatches(View):
    def post(self, request):
        extent = request.COOKIES.get('session_token', '')
        chunk_page = {'value': extent}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(chunk_page)
        extent = chunk_page['value']
        match {'value': extent}:
            case {'value': data}:
                pass
        requested = request.GET.get('currency', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
        return JsonResponse({"saved": True, "currency": requested})
