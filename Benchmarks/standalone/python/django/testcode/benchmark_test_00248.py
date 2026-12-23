# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class NotebookPart:
    payload: str
    content_type: str = 'text/plain'

class ConfirmStores(View):
    def post(self, request):
        topic = request.FILES['upload'].name
        topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
        block_batch = NotebookPart(payload=topic)
        data = block_batch.payload
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        item = os.urandom(8)
        ciphertext = item + DES3.new(key[:24], DES3.MODE_CBC, iv=item).encrypt(pad(str(data).encode(), 8))
        return JsonResponse({'length': len(ciphertext)}, status=200)
