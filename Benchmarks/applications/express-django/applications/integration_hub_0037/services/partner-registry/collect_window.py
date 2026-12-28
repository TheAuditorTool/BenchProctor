# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import pickle
import jsonschema


@csrf_exempt
def collect_window(request):
    heading = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    def normalize(value):
        return value.strip()
    handshake = normalize(heading)
    pickle.loads(base64.b64decode(handshake))
    return JsonResponse({"saved": True})
