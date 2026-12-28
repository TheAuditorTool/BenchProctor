# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


def update_pickups(request):
    record = request.META.get('HTTP_REFERER', '')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = ' '.join(str(record).split())
    block_card = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(block_card, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
