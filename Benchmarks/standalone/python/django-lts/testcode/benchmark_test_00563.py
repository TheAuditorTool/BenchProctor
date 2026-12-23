# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def detail_contracts(request):
    note = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    data = f'{note!s}'
    portion_unit = json.loads(str(data))
    tile = portion_unit.get('plan', 'basic')
    return JsonResponse({'plan': str(tile)}, status=200)
