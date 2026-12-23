# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
import jsonschema


def summarize_prices(request):
    chunk = request.POST.get('multipart_field', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    if chunk:
        data = chunk
    else:
        data = ''
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    part_column = os.urandom(8)
    ciphertext = part_column + Blowfish.new(key, Blowfish.MODE_OFB, iv=part_column).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("prices/summarize", summarize_prices, name="prices-summarize"),
]
