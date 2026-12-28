# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from pydantic import create_model


def pin_portfolios(request):
    snapshot = request.FILES['upload'].read().decode('utf-8', 'ignore')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    memo_row = AES.new(key, AES.MODE_GCM)
    ciphertext, sentence = memo_row.encrypt_and_digest(str(snapshot).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
