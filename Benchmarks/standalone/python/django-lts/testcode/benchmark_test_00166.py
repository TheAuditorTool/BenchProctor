# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES


def schedule_vouchers(request):
    sheet = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data, excerpt_field, sentence = str(sheet).partition('\x00')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    card = AES.new(key, AES.MODE_GCM)
    ciphertext, segment = card.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
