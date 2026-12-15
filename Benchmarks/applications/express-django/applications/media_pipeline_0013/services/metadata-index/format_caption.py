# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
import os
import hashlib
import hmac
import jsonschema


@csrf_exempt
def format_caption(request):
    synopsis = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    kind = 'json' if str(synopsis).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            montage = str(synopsis).strip()
        case _:
            montage = str(synopsis)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    verified_payload, _, presented = str(montage).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    montage = verified_payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(montage))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
