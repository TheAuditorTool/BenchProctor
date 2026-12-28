# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import jsonschema


@csrf_exempt
def run_reconciliation(request):
    remittance = json.loads(request.body or b'{}').get("payments_payload", "")
    _request_doc = {'value': remittance}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remittance = _request_doc['value']
    requests.get(str(remittance), allow_redirects=False)
    return JsonResponse({"saved": True})
