# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
import jsonschema


def rank_stores(request):
    cell = request.body.decode('utf-8')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    record_strip = os.urandom(12)
    ciphertext = record_strip + AESGCM(key).encrypt(record_strip, str(cell).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
