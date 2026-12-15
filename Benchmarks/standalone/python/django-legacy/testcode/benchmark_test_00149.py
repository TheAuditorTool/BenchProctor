# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import json
import os
import hashlib
from pydantic import create_model


class ReserveAllocations(View):
    def post(self, request):
        graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
        match {'value': graphql_var}:
            case {'value': data}:
                pass
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        padder = padding.PKCS7(128).padder()
        padded = padder.update(str(data).encode()) + padder.finalize()
        encryptor = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
        ciphertext = encryptor.update(padded) + encryptor.finalize()
        return JsonResponse({'length': len(ciphertext)}, status=200)
