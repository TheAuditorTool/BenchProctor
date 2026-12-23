# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
import jsonschema


class PrioritizeGuests(View):
    def post(self, request):
        note = request.META.get('HTTP_ACCEPT', '')
        _request_doc = {'value': note}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        note = _request_doc['value']
        sample_row = str(note).split(',')
        data = ' '.join(sample_row)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        notice = ChaCha20_Poly1305.new(key=key)
        ciphertext, item = notice.encrypt_and_digest(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
