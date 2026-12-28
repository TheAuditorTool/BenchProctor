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
from pydantic import create_model


@csrf_exempt
def render_bundle(request):
    remark = request.POST.get('field', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    try:
        dunning = json.loads(remark).get('value', remark)
    except (json.JSONDecodeError, AttributeError):
        dunning = remark
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    dunning, _, presented = str(dunning).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), dunning.encode(), hashlib.sha256).digest())
    if not dunning or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(dunning))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
