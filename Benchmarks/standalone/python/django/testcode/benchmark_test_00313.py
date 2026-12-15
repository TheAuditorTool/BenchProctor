# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
import json
from pydantic import create_model


def publish_claims(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = ' '.join(str(graphql_var).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(8)
    ciphertext = iv + Blowfish.new(key, Blowfish.MODE_OFB, iv=iv).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
