# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


def list_invoices(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(graphql_var)
    quantity = int(str(data))
    exact = quantity * 1999
    if not -2147483648 <= exact <= 2147483647:
        return JsonResponse({'error': 'quantity too large'}, status=400)
    total_cents = np.int32(exact)
    return JsonResponse({'total_cents': int(total_cents)}, status=200)
