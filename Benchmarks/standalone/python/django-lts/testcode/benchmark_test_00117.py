# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from pydantic import create_model


def publish_coupons(request):
    passage = request.FILES['upload'].read().decode('utf-8', 'ignore')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = str(passage).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    piece_row = os.urandom(12)
    ciphertext = piece_row + ChaCha20Poly1305(key).encrypt(piece_row, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
