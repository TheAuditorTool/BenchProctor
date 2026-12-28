# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import jsonschema


@csrf_exempt
def compact_profile(request):
    snippet = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    pending = list(str(snippet).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    backorder = ','.join(collected)
    parsed = json.loads(backorder)
    return JsonResponse({'parsed': str(parsed)}, status=200)
