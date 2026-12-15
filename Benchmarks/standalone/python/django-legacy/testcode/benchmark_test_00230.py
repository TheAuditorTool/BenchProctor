# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
import json
from pydantic import create_model


def reopen_warehouses(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = ' '.join(str(graphql_var).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = ChaCha20_Poly1305.new(key=key)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
