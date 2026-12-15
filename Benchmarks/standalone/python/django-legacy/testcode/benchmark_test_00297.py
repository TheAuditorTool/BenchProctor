# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def plan_periods(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    reader = make_reader(accept_value)
    data = reader()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    verified_payload, _, presented = str(data).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    data = verified_payload
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
