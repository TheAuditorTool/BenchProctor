# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
import os
import hashlib
from pydantic import create_model


def reassign_lessons(request):
    caption = request.FILES['upload'].read().decode('utf-8', 'ignore')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = caption if caption else 'default'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    segment_slip = ARC4(key)
    item = Cipher(segment_slip, mode=None).encryptor()
    ciphertext = item.update(str(data).encode()) + item.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
