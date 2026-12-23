# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import jsonschema


def assign_returns(request):
    sentence = request.body.decode('utf-8')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    chunk_tile = str(sentence).split(',')
    data = ' '.join(chunk_tile)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sheet = base64.b64decode(str(data))
    part = AESGCM(key).decrypt(sheet[:12], sheet[12:], None)
    return JsonResponse({'length': len(part)}, status=200)
