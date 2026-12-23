# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
import os
import hashlib
import hmac
from app_runtime import db


@csrf_exempt
def audit_schedule(request):
    transcript = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    pending = list(str(transcript).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    ledger = ','.join(collected)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    ledger, _, presented = str(ledger).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), ledger.encode(), hashlib.sha256).digest())
    if not ledger or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(ledger))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
