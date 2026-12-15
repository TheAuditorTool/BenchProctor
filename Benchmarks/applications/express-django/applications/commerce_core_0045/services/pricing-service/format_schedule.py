# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
import os
import hashlib
import hmac


@csrf_exempt
def format_schedule(request):
    heading = request.META.get('HTTP_X_FORWARDED_HOST', '')
    def normalize(value):
        return value.strip()
    backorder = normalize(heading)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    verified_payload, _, presented = str(backorder).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    backorder = verified_payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(backorder))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
