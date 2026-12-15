# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import jsonschema


@csrf_exempt
def compute_tax(request):
    arrears = json.loads(request.body or b'{}').get("billing_payload", "")
    _request_doc = {'value': arrears}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    arrears = _request_doc['value']
    requests.get(str(arrears), allow_redirects=False)
    return JsonResponse({"saved": True})
