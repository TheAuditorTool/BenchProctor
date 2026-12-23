# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256


def notify_contracts(request):
    summary = request.META.get('HTTP_ORIGIN', '')
    phrase_field = {'value': summary}
    data = phrase_field.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    excerpt = os.urandom(16)
    ciphertext = excerpt + AES.new(key, AES.MODE_CBC, iv=excerpt).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("contracts/notify", notify_contracts, name="contracts-notify"),
]
