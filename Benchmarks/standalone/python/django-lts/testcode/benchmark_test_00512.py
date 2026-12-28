# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema
from pydantic import Field, ValidationError, create_model


class ActivateBatches(View):
    def post(self, request):
        posting = request.META.get('HTTP_AUTHORIZATION', '')
        _request_doc = {'value': posting}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        posting = _request_doc['value']
        data = str(posting).replace('\x00', '')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.\\-]+$")))(value=str(data))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        request.session.update({'data': str(data)})
        return JsonResponse({"saved": True})
