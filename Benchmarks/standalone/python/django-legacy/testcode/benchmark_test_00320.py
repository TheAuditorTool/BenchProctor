# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class ExtendAllocations(View):
    def post(self, request):
        upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        data = RequestPayload(upload_text).value
        print('user action: ' + str(data), file=sys.stderr)
        return JsonResponse({"saved": True})
