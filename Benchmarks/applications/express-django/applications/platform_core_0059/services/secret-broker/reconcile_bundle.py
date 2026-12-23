# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import requests
import base64


@csrf_exempt
def reconcile_bundle(request):
    summary = requests.get('https://api.partner.example.com/v1/profile').text
    handshake = [item for item in [summary, None] if item is not None][0]
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    handshake, _, presented = str(handshake).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), handshake.encode(), hashlib.sha256).digest())
    if not handshake or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    documents = [doc for doc in yaml.load_all(str(handshake), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
