# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
import re
import json
from pydantic import Field, ValidationError, create_model


def merge_contacts(request):
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    block = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = '%s' % str(block)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.\\-]+$")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True, "tab": requested})
