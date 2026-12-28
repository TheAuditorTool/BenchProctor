# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import jsonschema


def rate_suppliers(request):
    draft = request.POST.get('field', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    count = int(str(draft))
    draft_column = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(draft_column.size)}, status=200)
