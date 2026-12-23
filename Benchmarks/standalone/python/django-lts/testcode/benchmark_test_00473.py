# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
import json
import os
import hashlib
from marshmallow import Schema, fields


def extend_warranties(request):
    remark = request.GET.get('id', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    try:
        data = json.loads(remark).get('value', remark)
    except (json.JSONDecodeError, AttributeError):
        data = remark
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    chunk_panel = ARC4(key)
    card = Cipher(chunk_panel, mode=None).encryptor()
    ciphertext = card.update(str(data).encode()) + card.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("warranties/extend", extend_warranties, name="warranties-extend"),
]
