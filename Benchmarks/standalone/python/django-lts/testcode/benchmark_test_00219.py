# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
import os
import hashlib
import base64
from marshmallow import Schema, fields


def unlock_positions(request):
    draft = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    data = '%s' % (draft,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    memo_row = ARC4(key)
    sentence = Cipher(memo_row, mode=None).encryptor()
    ciphertext = sentence.update(str(data).encode()) + sentence.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
