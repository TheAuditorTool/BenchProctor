# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad


def tally_contracts(request):
    extent = request.META.get('HTTP_ORIGIN', '')
    content_batch = {'value': extent}
    data = content_batch.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    chunk = os.urandom(8)
    ciphertext = chunk + DES3.new(key[:24], DES3.MODE_CBC, iv=chunk).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
