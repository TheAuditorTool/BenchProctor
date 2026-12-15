# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
import jsonschema


@csrf_exempt
def publish_index(request):
    notice = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    fields = {'value': notice}
    gauge = fields.get('value', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(gauge))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
