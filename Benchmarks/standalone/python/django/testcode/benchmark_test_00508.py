# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
import jsonschema


class ReopenRentals(View):
    def post(self, request):
        tile = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        _request_doc = {'value': tile}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tile = _request_doc['value']
        data = str(tile)[:1048576]
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        text_page = ChaCha20_Poly1305.new(key=key)
        ciphertext, element = text_page.encrypt_and_digest(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
