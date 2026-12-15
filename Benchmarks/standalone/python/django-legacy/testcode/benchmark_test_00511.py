# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
import jsonschema


class PricePatients(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        _request_doc = {'value': multipart_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        multipart_value = _request_doc['value']
        data = '%s' % str(multipart_value)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        padder = padding.PKCS7(128).padder()
        padded = padder.update(str(data).encode()) + padder.finalize()
        encryptor = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
        ciphertext = encryptor.update(padded) + encryptor.finalize()
        return JsonResponse({'length': len(ciphertext)}, status=200)
