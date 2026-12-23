# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import json
import os
import hashlib
from pydantic import create_model


def tally_reservations(request):
    caption = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = str(caption).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    strip_block = padding.PKCS7(128).padder()
    topic = strip_block.update(str(data).encode()) + strip_block.finalize()
    notice = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = notice.update(topic) + notice.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
