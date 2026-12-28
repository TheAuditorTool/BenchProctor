# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from pydantic import create_model


def approve_estimates(request):
    sentence = request.META.get('HTTP_HOST', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    match {'value': sentence}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    row_sheet = AES.new(key, AES.MODE_GCM)
    ciphertext, field = row_sheet.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
