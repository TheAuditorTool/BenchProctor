# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import json
import jsonschema


@csrf_exempt
def quote_shipment(request):
    headline = json.loads(request.body or b'{}').get("shipping_payload", "")
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", headline):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(headline))
    return JsonResponse({"saved": True})
