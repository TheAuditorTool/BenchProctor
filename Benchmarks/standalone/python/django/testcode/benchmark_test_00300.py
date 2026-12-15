# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import jsonschema


class PinPickups(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        _request_doc = {'value': referer_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        referer_value = _request_doc['value']
        fields = {'value': referer_value}
        data = fields.get('value', '')
        requests.get(str(data), allow_redirects=False)
        return JsonResponse({"saved": True})
