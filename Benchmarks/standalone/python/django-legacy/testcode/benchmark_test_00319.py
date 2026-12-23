# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad


def notify_pickups(request):
    chunk = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = [piece_extent for piece_extent in [chunk, None] if piece_extent is not None][0]
    record = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(record, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
