# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import jsonschema


class PricePromotions(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        _request_doc = {'value': referer_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        referer_value = _request_doc['value']
        data = str(referer_value)[:1048576]
        requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})
