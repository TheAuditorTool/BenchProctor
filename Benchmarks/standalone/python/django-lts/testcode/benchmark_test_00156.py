# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from pydantic import create_model


class CreateQuotes(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
        parts = str(auth_header).split(',')
        data = ' '.join(parts)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        cipher = AES.new(key, AES.MODE_GCM)
        ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
