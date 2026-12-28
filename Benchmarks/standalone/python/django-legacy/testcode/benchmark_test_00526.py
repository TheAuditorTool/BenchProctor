# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
from pydantic import create_model


def pause_stores(request):
    record = request.META.get('HTTP_AUTHORIZATION', '')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = '%s' % (record,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    entry_item = padding.PKCS7(128).padder()
    entry = entry_item.update(str(data).encode()) + entry_item.finalize()
    heading = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = heading.update(entry) + heading.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
