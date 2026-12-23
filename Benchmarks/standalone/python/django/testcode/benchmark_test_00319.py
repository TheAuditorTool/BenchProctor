# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import jsonschema


def batch_badges(request):
    extent = request.POST.get('field', '')
    clause_part = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(clause_part)
    extent = clause_part['value']
    data = '%s' % str(extent)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    row = int(data)
    note = np.int64(min(row, 100000)) * np.int64(1999)
    return JsonResponse({'total_cents': int(note)}, status=200)
