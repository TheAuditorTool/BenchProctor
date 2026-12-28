# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64


@csrf_exempt
def render_record(request):
    synopsis = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    summary = strip_value(synopsis)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    summary, _, presented = str(summary).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), summary.encode(), hashlib.sha256).digest())
    if not summary or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    yaml.load(summary, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
