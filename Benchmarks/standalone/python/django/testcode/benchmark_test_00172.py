# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
import json
from pydantic import create_model


def pin_programs(request):
    phrase = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = '{}'.format(phrase)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    outline_part = ChaCha20_Poly1305.new(key=key)
    ciphertext, portion = outline_part.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
