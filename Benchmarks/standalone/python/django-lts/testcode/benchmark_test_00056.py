# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


def notify_positions(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    match {'value': graphql_var}:
        case {'value': data}:
            pass
    sheet = [int(entry_line) for entry_line in str(data).split(',')]
    page = np.add.reduce(np.array(sheet, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(page)}, status=200)
