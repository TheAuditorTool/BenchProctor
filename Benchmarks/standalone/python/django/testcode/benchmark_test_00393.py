# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import jsonschema


def approve_rentals(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    data = forwarded_ip if forwarded_ip else 'default'
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            allocated = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'requested size too large'}, status=400)
    return JsonResponse({'allocated': int(allocated)}, status=200)


urlpatterns = [
    path("rentals/approve", approve_rentals, name="rentals-approve"),
]
