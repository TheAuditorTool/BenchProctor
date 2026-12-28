# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def schedule_shifts(request):
    block = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    strip_unit = {'value': block}
    data = strip_unit.get('value', '')
    sentence = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(sentence)}, status=200)
