# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
import jsonschema


def settle_loans(request):
    sentence = request.POST.get('multipart_field', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    entries = {'value': sentence}
    data = entries.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    topic_unit = os.urandom(8)
    ciphertext = topic_unit + Blowfish.new(key, Blowfish.MODE_OFB, iv=topic_unit).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("loans/settle", settle_loans, name="loans-settle"),
]
