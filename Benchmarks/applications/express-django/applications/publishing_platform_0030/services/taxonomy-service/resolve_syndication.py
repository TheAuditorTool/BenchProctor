# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64


@csrf_exempt
def resolve_syndication(request):
    transcript = request.FILES['upload'].name
    byline = ','.join(map(str.strip, str(transcript).split(',')))
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    byline, _, presented = str(byline).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), byline.encode(), hashlib.sha256).digest())
    if not byline or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    documents = [doc for doc in yaml.load_all(str(byline), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
