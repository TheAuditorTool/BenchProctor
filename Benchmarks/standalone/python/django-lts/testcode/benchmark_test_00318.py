# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from pydantic import create_model


class BundleColumn:
    def __init__(self, sentence):
        self._raw = sentence
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def cancel_jobs(request):
    tile_block = request.META.get('HTTP_HOST', '')
    tile_block = create_model('_RequestModel', value=(str | None, None))(value=tile_block).value
    data = BundleColumn(tile_block).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    passage = os.urandom(8)
    ciphertext = passage + DES3.new(key[:24], DES3.MODE_CBC, iv=passage).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
