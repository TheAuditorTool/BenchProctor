# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
import jsonschema


def schedule_stores(request):
    sentence = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    data = '%s' % str(sentence)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    block_stack = os.urandom(16)
    ciphertext = block_stack + AES.new(key, AES.MODE_CBC, iv=block_stack).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("stores/schedule", schedule_stores, name="stores-schedule"),
]
