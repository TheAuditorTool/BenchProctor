# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


def detail_receipts(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = graphql_var if graphql_var else 'default'
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(buffer.size)}, status=200)
