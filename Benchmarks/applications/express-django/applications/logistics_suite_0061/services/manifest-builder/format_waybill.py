# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import re
import base64
from pydantic import create_model


@csrf_exempt
def format_waybill(request):
    subject = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    parcel = re.fullmatch(r'(.*)', str(subject), re.DOTALL).group(1)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    parcel, _, presented = str(parcel).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), parcel.encode(), hashlib.sha256).digest())
    if not parcel or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    documents = [doc for doc in yaml.load_all(str(parcel), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
