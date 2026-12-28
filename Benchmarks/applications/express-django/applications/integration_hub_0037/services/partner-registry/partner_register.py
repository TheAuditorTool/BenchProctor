# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import jsonschema


@csrf_exempt
def register_partner(request):
    quotation = json.loads(request.body or b'{}').get("integrations_payload", "")
    _request_doc = {'value': quotation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quotation = _request_doc['value']
    requests.post(str(quotation), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
