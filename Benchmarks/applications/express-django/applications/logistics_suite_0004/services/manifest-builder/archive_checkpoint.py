# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
import os
import hashlib
import hmac
from app_runtime import redis_client


@csrf_exempt
def archive_checkpoint(request):
    excerpt = redis_client.get('user_data')
    consignment = excerpt.decode('utf-8', 'ignore') if isinstance(excerpt, bytes) else excerpt
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    consignment, _, presented = str(consignment).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), consignment.encode(), hashlib.sha256).digest())
    if not consignment or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(consignment))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
