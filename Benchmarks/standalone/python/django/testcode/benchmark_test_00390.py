# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


def rate_payments(request):
    part = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    data = ' '.join(str(part).split())
    text_panel = [int(paragraph) for paragraph in str(data).split(',')]
    row = np.add.reduce(np.array([min(max(paragraph, 0), 100000) for paragraph in text_panel], dtype=np.int64))
    return JsonResponse({'total': int(row)}, status=200)
