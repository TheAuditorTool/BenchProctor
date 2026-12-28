# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json
import jsonschema


@csrf_exempt
def normalize_roster(request):
    wording = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    pending = list(str(wording).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    remittance = ','.join(collected)
    yaml.load(remittance, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
