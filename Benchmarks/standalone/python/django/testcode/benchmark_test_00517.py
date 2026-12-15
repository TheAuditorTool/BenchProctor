# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
from marshmallow import Schema, fields, validate, ValidationError


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
logging.basicConfig(level=logging.INFO)

class FinalizeBranches(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        data = RequestPayload(xml_value).value
        page = request.GET.get('page', '1')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        processed = data
        logging.info('User action: ' + str(processed))
        return JsonResponse({"saved": True, "page": page})
