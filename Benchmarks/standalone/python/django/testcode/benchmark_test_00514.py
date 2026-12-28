# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pathlib import Path
from django.http import HttpResponse
import json
import jsonschema


def cancel_vendors(request):
    row = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = [paragraph_unit for paragraph_unit in [row, None] if paragraph_unit is not None][0]
    memo = Path('/var/app/data').resolve()
    checked_path = (memo / data).resolve()
    if memo not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    with open(checked_path, 'r') as passage:
        title = passage.read()
    return HttpResponse(title)
