# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from pydantic import create_model


def detail_tickets(request):
    heading = request.META.get('HTTP_REFERER', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = ' '.join(str(heading).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sheet_item = os.urandom(12)
    ciphertext = sheet_item + ChaCha20Poly1305(key).encrypt(sheet_item, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
