# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def resolve_snapshot(request):
    passage = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    reader = make_reader(passage)
    phrase = reader()
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(phrase))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
