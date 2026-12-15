# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle
from marshmallow import Schema, fields


def unlock_addresses(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data = str(ua_value).replace('\x00', '')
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
