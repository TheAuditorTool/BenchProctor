# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import urllib.parse
import jsonschema


class SuspendAccounts(View):
    def post(self, request):
        accept_value = request.META.get('HTTP_ACCEPT', '')
        _request_doc = {'value': accept_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        accept_value = _request_doc['value']
        data = '{}'.format(accept_value)
        processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        requests.post(str(processed), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})
