# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle


@csrf_exempt
def merge_report(request):
    remark = request.META.get('HTTP_ACCEPT', '')
    montage = ','.join(map(str.strip, str(remark).split(',')))
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    montage, _, presented = str(montage).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), montage.encode(), hashlib.sha256).digest())
    if not montage or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    pickle.loads(base64.b64decode(montage))
    return JsonResponse({"saved": True})
