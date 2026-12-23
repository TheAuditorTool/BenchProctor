# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class TabletStrip:
    payload: str
    content_type: str = 'text/plain'

class ReservePromotions(View):
    def post(self, request):
        item = request.FILES['upload'].name
        item = create_model('_RequestModel', value=(str | None, None))(value=item).value
        listing_sheet = TabletStrip(payload=item)
        data = listing_sheet.payload
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        element = AES.new(key, AES.MODE_GCM)
        ciphertext, tile = element.encrypt_and_digest(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
