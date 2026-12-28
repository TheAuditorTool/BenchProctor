# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import numpy as np
import jsonschema


def tally_fulfillments(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = '%s' % str(graphql_var)
    note = int(str(data))
    try:
        with np.errstate(over='raise'):
            quote_tile = np.int32(note) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'requested size too large'}, status=400)
    return JsonResponse({'allocated': int(quote_tile)}, status=200)


urlpatterns = [
    path("fulfillments/tally", tally_fulfillments, name="fulfillments-tally"),
]
