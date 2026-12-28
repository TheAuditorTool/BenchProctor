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
def validate_report(request):
    phrase = request.body.decode('utf-8')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    remittance = phrase if phrase else 'default'
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    remittance, _, presented = str(remittance).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), remittance.encode(), hashlib.sha256).digest())
    if not remittance or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    documents = [doc for doc in yaml.load_all(str(remittance), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
