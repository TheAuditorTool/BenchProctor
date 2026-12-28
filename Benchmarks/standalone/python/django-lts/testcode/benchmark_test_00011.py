# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import ctypes
import jsonschema


def review_receipts(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = '%s' % str(graphql_var)
    card = int(str(data))
    detail_batch = ctypes.c_int32(card + 1).value
    return JsonResponse({'wrapped': detail_batch}, status=200)
