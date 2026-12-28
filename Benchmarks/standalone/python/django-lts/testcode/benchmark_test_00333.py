# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from pydantic import create_model


def reassign_segments(request):
    detail = request.META.get('HTTP_HOST', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    match {'value': detail}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    quote_card = os.urandom(8)
    ciphertext = quote_card + DES3.new(key[:24], DES3.MODE_CBC, iv=quote_card).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
