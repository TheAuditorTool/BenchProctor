# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema
from pydantic import Field, ValidationError, create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class ShowVehicles(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        data = RequestPayload(origin_value).value
        page = request.GET.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(data))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        processed = data
        cache.set('active_tenant', str(processed), None)
        return JsonResponse({"saved": True, "page": page})
