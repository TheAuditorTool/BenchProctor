# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from dataclasses import dataclass
import os
import hashlib
from pydantic import create_model


@dataclass
class RosterPanel:
    payload: str
    content_type: str = 'text/plain'

def rank_branches(request):
    segment = request.FILES['upload'].name
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    text_slip = RosterPanel(payload=segment)
    data = text_slip.payload
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    remark = padding.PKCS7(128).padder()
    passage = remark.update(str(data).encode()) + remark.finalize()
    part = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = part.update(passage) + part.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
