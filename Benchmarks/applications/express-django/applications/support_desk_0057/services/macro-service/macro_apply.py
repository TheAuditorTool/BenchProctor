# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import jsonschema


@csrf_exempt
def apply_macro(request):
    synopsis = json.loads(request.body or b'{}').get("support_payload", "")
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    parsed = json.loads(synopsis)
    return JsonResponse({'parsed': str(parsed)}, status=200)
