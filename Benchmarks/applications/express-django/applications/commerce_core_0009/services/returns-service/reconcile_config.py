# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
import os
import hashlib
import hmac
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def reconcile_config(request):
    paragraph = request.POST.get('field', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    reader = make_reader(paragraph)
    backorder = reader()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    backorder, _, presented = str(backorder).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), backorder.encode(), hashlib.sha256).digest())
    if not backorder or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(backorder))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
