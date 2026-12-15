# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema
import json


@csrf_exempt
def register_mandate(request):
    remittance = json.loads(request.body or b'{}').get("payments_payload", "")
    _request_doc = {'value': remittance}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remittance = _request_doc['value']
    try:
        jsonschema.validate(str(remittance), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    ledger = remittance
    os.system('echo ' + str(ledger))
    return JsonResponse({"saved": True})
