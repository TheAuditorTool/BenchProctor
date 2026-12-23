# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import jsonschema


def unlock_timesheets(request):
    memo = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    data = '%s' % (memo,)
    panel_strip = int(str(data))
    try:
        with np.errstate(over='raise'):
            clause = np.int32(panel_strip) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'requested size too large'}, status=400)
    return JsonResponse({'allocated': int(clause)}, status=200)
