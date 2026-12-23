# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import hashlib
import hmac
import requests
import base64
import pickle


@csrf_exempt
def merge_canary(request):
    paragraph = requests.get('https://api.partner.example.com/v1/profile').text
    tagline = paragraph if paragraph else 'default'
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    tagline, _, presented = str(tagline).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), tagline.encode(), hashlib.sha256).digest())
    if not tagline or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    pickle.loads(base64.b64decode(tagline))
    return JsonResponse({"saved": True})
