# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
import re
from marshmallow import Schema, fields


def settle_grants(request):
    title = request.POST.get('field', '')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    data = re.fullmatch(r'(.*)', str(title), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    chunk_page = os.urandom(12)
    ciphertext = chunk_page + ChaCha20Poly1305(key).encrypt(chunk_page, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
