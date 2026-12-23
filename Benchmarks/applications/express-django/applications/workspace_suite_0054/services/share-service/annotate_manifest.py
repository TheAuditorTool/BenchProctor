# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
import jsonschema


@csrf_exempt
def annotate_manifest(request):
    blurb = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    wording = [item for item in [blurb, None] if item is not None][0]
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(wording))), allow_pickle=False)
    return JsonResponse({'items': int(arr.size)}, status=200)
