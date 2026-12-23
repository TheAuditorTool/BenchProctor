# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from dataclasses import dataclass
import base64
import pickle
import jsonschema


@dataclass
class NotebookTile:
    payload: str
    content_type: str = 'text/plain'

class PriceCredits(View):
    def post(self, request):
        segment = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': segment}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        segment = _request_doc['value']
        topic_unit = NotebookTile(payload=segment)
        data = topic_unit.payload
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
