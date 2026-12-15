# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import jsonschema


def duplicate_campaigns(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = tag_value if tag_value else 'default'
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for _item in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'too many items'}, status=400)
    return JsonResponse({'count': int(count)}, status=200)


urlpatterns = [
    path("campaigns/duplicate", duplicate_campaigns, name="campaigns-duplicate"),
]
