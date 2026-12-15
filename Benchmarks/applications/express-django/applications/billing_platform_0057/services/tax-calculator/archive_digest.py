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


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def archive_digest(request):
    caption = request.body.decode('utf-8')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    remittance = RequestPayload(caption).value
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    verified_payload, _, presented = str(remittance).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    remittance = verified_payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(remittance))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
