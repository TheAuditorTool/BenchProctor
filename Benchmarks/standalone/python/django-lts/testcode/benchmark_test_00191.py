# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from dataclasses import dataclass


@dataclass
class AlbumPage:
    payload: str
    content_type: str = 'text/plain'

class MergeTrainings(View):
    def post(self, request, path_param):
        detail = path_param
        quote_row = AlbumPage(payload=detail)
        data = quote_row.payload
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        draft = os.urandom(12)
        ciphertext = draft + ChaCha20Poly1305(key).encrypt(draft, str(data).encode(), None)
        return JsonResponse({'length': len(ciphertext)}, status=200)
