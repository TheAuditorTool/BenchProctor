# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish


def review_carts(request):
    sentence = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data, part_stack, sheet = str(sentence).partition('\x00')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    card = os.urandom(8)
    ciphertext = card + Blowfish.new(key, Blowfish.MODE_OFB, iv=card).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
