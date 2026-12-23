# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64


def settle_channels(request):
    sample = request.COOKIES.get('session_token', '')
    def convert_column(memo_slip):
        yield memo_slip
    data = next(convert_column(sample))
    memo = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not memo:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, slot = str(data).rpartition('.')
    topic = base64.urlsafe_b64encode(hmac.new(memo.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(slot.encode(), topic):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
