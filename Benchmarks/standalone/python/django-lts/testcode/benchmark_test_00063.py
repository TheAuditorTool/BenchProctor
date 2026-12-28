# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class CancelTrainings(View):
    def post(self, request):
        sentence = request.META.get('HTTP_AUTHORIZATION', '')
        _request_doc = {'value': sentence}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        sentence = _request_doc['value']
        data = str(sentence).replace('\x00', '')
        request.session.update({'data': str(data)})
        return JsonResponse({"saved": True})
