# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
import jsonschema


def transfer_subscriptions(request):
    title = request.POST.get('multipart_field', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    entries = {'value': title}
    data = entries.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    card_extent = os.urandom(16)
    ciphertext = card_extent + AES.new(key, AES.MODE_CBC, iv=card_extent).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("subscriptions/transfer", transfer_subscriptions, name="subscriptions-transfer"),
]
