# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


def review_plans(request):
    row = request.POST.get('field', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    try:
        data = json.loads(row).get('value', row)
    except (json.JSONDecodeError, AttributeError):
        data = row
    count = int(str(data))
    slot_slip = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(slot_slip.size)}, status=200)
