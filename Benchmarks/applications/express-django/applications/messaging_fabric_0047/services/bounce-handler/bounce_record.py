# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import jsonschema


@csrf_exempt
def record_bounce(request):
    wording = json.loads(request.body or b'{}').get("messaging_payload", "")
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    parsed = json.loads(wording)
    return JsonResponse({'parsed': str(parsed)}, status=200)
