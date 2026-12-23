# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
import jsonschema


def duplicate_units(request):
    entry = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    data = entry if entry else 'default'
    panel_stack = re.match(r'^[^@]+@([^@]+)$', str(data))
    snapshot = panel_stack.group(1)
    return JsonResponse({'domain': snapshot}, status=200)
