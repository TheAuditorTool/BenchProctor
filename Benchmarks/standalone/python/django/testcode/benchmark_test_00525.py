# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import jsonschema


def reschedule_guests(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = str(tag_value).replace('\x00', '')
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            unit_price = np.int32(1999)
            total_cents = np.int32(quantity) * unit_price
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'quantity too large'}, status=400)
    return JsonResponse({'total_cents': int(total_cents)}, status=200)
