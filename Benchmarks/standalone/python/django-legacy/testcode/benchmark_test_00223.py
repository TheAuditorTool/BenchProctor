# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from pydantic import create_model


class SplitRentals(View):
    def post(self, request):
        remark = request.FILES['upload'].read().decode('utf-8', 'ignore')
        remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
        match {'value': remark}:
            case {'value': data}:
                pass
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        piece_extent = ChaCha20_Poly1305.new(key=key)
        ciphertext, heading = piece_extent.encrypt_and_digest(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
