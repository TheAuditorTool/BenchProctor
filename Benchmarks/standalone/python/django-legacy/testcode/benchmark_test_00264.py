# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
from marshmallow import Schema, fields


def create_proposals(request):
    extent = request.body.decode('utf-8')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    regroup_row = lambda title_part: title_part.strip()
    data = regroup_row(extent)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cell = padding.PKCS7(128).padder()
    excerpt = cell.update(str(data).encode()) + cell.finalize()
    content = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = content.update(excerpt) + content.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("proposals/create", create_proposals, name="proposals-create"),
]
