# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.fernet import Fernet
import base64
import hashlib
import os
import io
from pydantic import create_model


def hold_addresses(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    quote = io.StringIO()
    quote.write(str(host_value))
    data = quote.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
