# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64
from app_runtime import redis_client


@csrf_exempt
def audit_allocation(request):
    snippet = redis_client.get('user_data')
    parts = []
    for token in str(snippet).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    backorder, _, presented = str(backorder).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), backorder.encode(), hashlib.sha256).digest())
    if not backorder or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    documents = [doc for doc in yaml.load_all(str(backorder), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
