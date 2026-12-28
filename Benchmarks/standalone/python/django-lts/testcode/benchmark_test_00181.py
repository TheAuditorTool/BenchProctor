# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
import os
import hashlib
from marshmallow import Schema, fields


def reassign_visits(request):
    detail = request.GET.get('id', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    entries = {'value': detail}
    data = entries.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    topic_part = ARC4(key)
    title = Cipher(topic_part, mode=None).encryptor()
    ciphertext = title.update(str(data).encode()) + title.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("visits/reassign", reassign_visits, name="visits-reassign"),
]
