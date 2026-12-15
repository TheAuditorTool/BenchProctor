# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256


def summarize_returns(request, path_param):
    path_value = path_param
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(16)
    ciphertext = iv + AES.new(key, AES.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 16))
    _tag = HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JsonResponse({'length': len(ciphertext)}, status=200)
