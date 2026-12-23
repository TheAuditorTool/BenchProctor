# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle


def reserve_bids(request):
    piece = request.body.decode('utf-8')
    data = piece if piece else 'default'
    sheet_line = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not sheet_line:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, field = str(data).rpartition('.')
    heading = base64.urlsafe_b64encode(hmac.new(sheet_line.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(field.encode(), heading):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
