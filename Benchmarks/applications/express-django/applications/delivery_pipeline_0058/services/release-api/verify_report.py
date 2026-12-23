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
def verify_report(request):
    footnote = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    strip_value = lambda v: v.strip()
    summary = strip_value(footnote)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    summary, _, presented = str(summary).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), summary.encode(), hashlib.sha256).digest())
    if not summary or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    pickle.loads(base64.b64decode(summary))
    return JsonResponse({"saved": True})
