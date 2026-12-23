# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from pydantic import create_model


class GazetteLot:
    def __init__(self, sheet):
        self._raw = sheet
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def update_units(request):
    heading_unit = request.META.get('HTTP_HOST', '')
    heading_unit = create_model('_RequestModel', value=(str | None, None))(value=heading_unit).value
    data = GazetteLot(heading_unit).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    remark = ChaCha20_Poly1305.new(key=key)
    ciphertext, card = remark.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
