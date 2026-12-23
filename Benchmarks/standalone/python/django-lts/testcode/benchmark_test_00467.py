# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
from pydantic import create_model


def notify_pickups(request):
    remark = request.META.get('HTTP_AUTHORIZATION', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = '{}'.format(remark)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    excerpt_block = padding.PKCS7(128).padder()
    sheet = excerpt_block.update(str(data).encode()) + excerpt_block.finalize()
    card = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = card.update(sheet) + card.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
