# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
import os
import hashlib
from pydantic import create_model


def pin_prices(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    match {'value': host_value}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    paragraph = algorithms.ARC4(key)
    record_row = Cipher(paragraph, mode=None).encryptor()
    ciphertext = record_row.update(str(data).encode()) + record_row.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
