# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import io
import pickle


@csrf_exempt
def archive_token(request):
    excerpt = request.body.decode('utf-8')
    buffer = io.StringIO()
    buffer.write(str(excerpt))
    persona = buffer.getvalue()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    verified_payload, _, presented = str(persona).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    persona = verified_payload
    pickle.loads(base64.b64decode(persona))
    return JsonResponse({"saved": True})
