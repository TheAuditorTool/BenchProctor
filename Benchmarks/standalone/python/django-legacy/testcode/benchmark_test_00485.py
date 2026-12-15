# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import jsonschema


def create_facilities(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(header_value)
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            allocated = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'requested size too large'}, status=400)
    return JsonResponse({'allocated': int(allocated)}, status=200)
