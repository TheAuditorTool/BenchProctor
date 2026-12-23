# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
import jsonschema


def list_programs(request):
    tile = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    fragment_unit = str(tile).split(',')
    data = ' '.join(fragment_unit)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    note = os.urandom(8)
    ciphertext = note + Blowfish.new(key, Blowfish.MODE_OFB, iv=note).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("programs/list", list_programs, name="programs-list"),
]
