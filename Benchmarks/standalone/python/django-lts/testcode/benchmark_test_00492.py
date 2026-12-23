# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class FolioSlip:
    payload: str
    content_type: str = 'text/plain'

def merge_venues(request):
    segment = request.FILES['upload'].name
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    portion_part = FolioSlip(payload=segment)
    data = portion_part.payload
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    remark = os.urandom(12)
    ciphertext = remark + ChaCha20Poly1305(key).encrypt(remark, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
