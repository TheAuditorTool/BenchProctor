# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
import jsonschema


def settle_carriers(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(json_value)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
