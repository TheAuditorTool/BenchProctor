# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
import jsonschema


@csrf_exempt
def validate_signature(request):
    preface = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    addendum = [item for item in [preface, None] if item is not None][0]
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(addendum))), allow_pickle=False)
    return JsonResponse({'items': int(arr.size)}, status=200)
