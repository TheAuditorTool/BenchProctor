# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


def submit_pickups(request):
    summary = request.COOKIES.get('session_token', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data = ' '.join(str(summary).split())
    segment_field = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(segment_field, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
