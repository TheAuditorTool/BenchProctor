# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
import jsonschema


def pause_vendors(request):
    field = request.body.decode('utf-8')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    data = '{}'.format(field)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    passage_unit = ChaCha20_Poly1305.new(key=key)
    ciphertext, content = passage_unit.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
