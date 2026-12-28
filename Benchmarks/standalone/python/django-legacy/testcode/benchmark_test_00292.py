# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
from pydantic import create_model


def plan_receipts(request):
    quote = request.FILES['upload'].read().decode('utf-8', 'ignore')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    match {'value': quote}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    record_strip = os.urandom(8)
    ciphertext = record_strip + Blowfish.new(key, Blowfish.MODE_OFB, iv=record_strip).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
