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
def rotate_config(request):
    snippet = request.META.get('HTTP_REFERER', '')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    try:
        gauge = json.loads(snippet).get('value', snippet)
    except (json.JSONDecodeError, AttributeError):
        gauge = snippet
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    gauge, _, presented = str(gauge).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), gauge.encode(), hashlib.sha256).digest())
    if not gauge or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(gauge))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
