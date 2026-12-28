# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle
from pydantic import create_model


@csrf_exempt
def reconcile_secret(request):
    subject = request.POST.get('field', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    persona = '%s' % (subject,)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    persona, _, presented = str(persona).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), persona.encode(), hashlib.sha256).digest())
    if not persona or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    pickle.loads(base64.b64decode(persona))
    return JsonResponse({"saved": True})
