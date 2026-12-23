# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import jsonschema


class DuplicateVenues(View):
    def post(self, request):
        phrase = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        _request_doc = {'value': phrase}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        phrase = _request_doc['value']
        data = '{}'.format(phrase)
        if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session.update({'data': str(data)})
        return JsonResponse({"saved": True})
