# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from marshmallow import Schema, fields


def close_claims(request):
    portion = request.POST.get('field', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = str(portion)[:1048576]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    subject_part = os.urandom(12)
    ciphertext = subject_part + AESGCM(key).encrypt(subject_part, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
