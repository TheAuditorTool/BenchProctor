# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from pydantic import create_model


class TrackWishlists(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
        fields = {'value': auth_header}
        data = fields.get('value', '')
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        iv = os.urandom(16)
        ciphertext = iv + AES.new(key, AES.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 16))
        _tag = HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
        return JsonResponse({'length': len(ciphertext)}, status=200)
