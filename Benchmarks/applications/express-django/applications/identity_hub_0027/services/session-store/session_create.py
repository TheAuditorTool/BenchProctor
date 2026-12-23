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
from marshmallow import Schema, fields


@csrf_exempt
def create_session(request):
    wording = json.loads(request.body or b'{}').get("identity_payload", "")
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    wording, _, presented = str(wording).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), wording.encode(), hashlib.sha256).digest())
    if not wording or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(wording))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
