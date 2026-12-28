# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from urllib.parse import unquote
import jsonschema


def hold_fulfillments(request):
    block = request.POST.get('field', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = unquote(block)
    fragment_part = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = fragment_part['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
