# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
import jsonschema


class BatchMenus(View):
    def post(self, request):
        record = request.POST.get('multipart_field', '')
        _request_doc = {'value': record}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        record = _request_doc['value']
        if record:
            data = record
        else:
            data = ''
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        outline_leaf = ChaCha20_Poly1305.new(key=key)
        ciphertext, summary = outline_leaf.encrypt_and_digest(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
