# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import jsonschema
import contextvars


blueprint_unit: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ExtendClinics(View):
    def post(self, request):
        piece = request.META.get('HTTP_REFERER', '')
        slot_extent = {'value': piece}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(slot_extent)
        piece = slot_extent['value']
        blueprint_unit.set(piece)
        data = blueprint_unit.get()
        quote = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        data = quote.get(str(data), 'https://status.pycdn.io/health')
        requests.head(str(data), allow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})
