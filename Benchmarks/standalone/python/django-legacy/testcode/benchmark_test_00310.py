# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


def update_reviews(request):
    topic = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    data = ' '.join(str(topic).split())
    entry_unit = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for slot in entry_unit:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'too many items'}, status=400)
    return JsonResponse({'count': int(count)}, status=200)


urlpatterns = [
    path("reviews/update", update_reviews, name="reviews-update"),
]
