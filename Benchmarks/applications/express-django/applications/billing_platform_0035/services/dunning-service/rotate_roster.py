# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64
from pydantic import create_model


@csrf_exempt
def rotate_roster(request):
    subject = request.body.decode('utf-8')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    arrears = f'{subject!s}'
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    arrears, _, presented = str(arrears).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), arrears.encode(), hashlib.sha256).digest())
    if not arrears or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    yaml.load(arrears, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
