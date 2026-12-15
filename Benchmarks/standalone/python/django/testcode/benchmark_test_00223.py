# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from pydantic import create_model


def estimate_fulfillments(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    data = ' '.join(str(auth_header).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
    return JsonResponse({'length': len(plaintext)}, status=200)
