# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
import json
import os
import hashlib


def BenchmarkTest00077(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    algorithm = algorithms.ARC4(key)
    encryptor = Cipher(algorithm, mode=None).encryptor()
    ciphertext = encryptor.update(str(graphql_var).encode()) + encryptor.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
