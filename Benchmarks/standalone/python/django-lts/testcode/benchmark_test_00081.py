# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
import jsonschema


def detail_fleets(request):
    segment = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = '%s' % str(segment)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    chunk_page = os.urandom(8)
    ciphertext = chunk_page + DES3.new(key[:24], DES3.MODE_CBC, iv=chunk_page).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
