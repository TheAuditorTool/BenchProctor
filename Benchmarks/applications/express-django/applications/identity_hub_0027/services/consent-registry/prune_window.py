# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json
import jsonschema


@csrf_exempt
def prune_window(request):
    subtitle = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    persona = f'{subtitle!s}'
    parsed = yaml.safe_load(persona)
    return JsonResponse({'parsed': str(parsed)}, status=200)
