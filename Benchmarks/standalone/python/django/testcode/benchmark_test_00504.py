# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
import json
from pydantic import create_model


def update_surveys(request):
    phrase = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = '{}'.format(phrase)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    clause_item = os.urandom(8)
    ciphertext = clause_item + Blowfish.new(key, Blowfish.MODE_OFB, iv=clause_item).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
