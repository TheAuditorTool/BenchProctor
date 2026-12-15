# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class RestoreFleets(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        form = FormData(payload=upload_name)
        data = form.payload
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        nonce = os.urandom(12)
        ciphertext = nonce + ChaCha20Poly1305(key).encrypt(nonce, str(data).encode(), None)
        return JsonResponse({'length': len(ciphertext)}, status=200)
