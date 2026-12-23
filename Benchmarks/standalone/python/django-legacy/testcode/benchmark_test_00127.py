# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
import os
import hashlib
import jsonschema


class ConfirmFulfillments(View):
    def post(self, request):
        summary = request.body.decode('utf-8')
        _request_doc = {'value': summary}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        summary = _request_doc['value']
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        excerpt_item = algorithms.ARC4(key)
        cell = Cipher(excerpt_item, mode=None).encryptor()
        ciphertext = cell.update(str(summary).encode()) + cell.finalize()
        return JsonResponse({'length': len(ciphertext)}, status=200)
