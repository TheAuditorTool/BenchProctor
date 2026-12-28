# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


def estimate_facilities(request):
    caption = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    data = ' '.join(str(caption).split())
    tile_lot = str(data).split(',')
    count = np.int16(0)
    for memo in tile_lot:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)
