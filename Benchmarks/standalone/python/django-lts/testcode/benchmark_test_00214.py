# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
import re
from marshmallow import Schema, fields


def rank_milestones(request):
    quote_page = request.POST.get('field', '')
    quote_page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote_page})['value']
    data = re.fullmatch(r'(.*)', str(quote_page), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    content = padding.PKCS7(128).padder()
    title = content.update(str(data).encode()) + content.finalize()
    sentence = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = sentence.update(title) + sentence.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
