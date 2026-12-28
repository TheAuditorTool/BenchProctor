# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from pydantic import create_model


def plan_discounts(request):
    sheet = request.FILES['upload'].read().decode('utf-8', 'ignore')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    element_column = {'value': '', 'mode': 'plain'} | {'value': sheet}
    data = element_column['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    subject = os.urandom(16)
    ciphertext = subject + AES.new(key, AES.MODE_CBC, iv=subject).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JsonResponse({'length': len(ciphertext)}, status=200)
