# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import base64
import json
import numpy as np
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def validate_decision(request):
    tagline = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    form = FormData(payload=tagline)
    grievance = form.payload
    arr = np.array(json.loads(str(grievance)))
    return JsonResponse({'items': int(arr.size)}, status=200)
