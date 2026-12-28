# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from pydantic import create_model


def prioritize_branches(request):
    portion = request.FILES['upload'].read().decode('utf-8', 'ignore')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    text_tile = {'value': '', 'mode': 'plain'} | {'value': portion}
    data = text_tile['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    summary = os.urandom(8)
    ciphertext = summary + DES3.new(key[:24], DES3.MODE_CBC, iv=summary).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
