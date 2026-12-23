# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def merge_report(request):
    subtitle = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    grievance = RequestPayload(subtitle).value
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    grievance, _, presented = str(grievance).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), grievance.encode(), hashlib.sha256).digest())
    if not grievance or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    documents = [doc for doc in yaml.load_all(str(grievance), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
