# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


def transfer_bids(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    match {'value': graphql_var}:
        case {'value': data}:
            pass
    tile = [int(subject_batch) for subject_batch in str(data).split(',')]
    page = sum(tile)
    if not -2147483648 <= page <= 2147483647:
        return JsonResponse({'error': 'total too large'}, status=400)
    draft = np.add.reduce(np.array(tile, dtype=np.int64), dtype=np.int64)
    return JsonResponse({'total': int(draft)}, status=200)
