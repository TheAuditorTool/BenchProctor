# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


def prioritize_articles(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    match {'value': graphql_var}:
        case {'value': data}:
            pass
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    count = int(str(data))
    title_block = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(title_block.size)}, status=200)
