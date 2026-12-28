# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from marshmallow import Schema, fields


def assign_coupons(request):
    content = request.GET.get('id', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    entries = {'value': content}
    data = entries.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    excerpt_line = os.urandom(12)
    ciphertext = excerpt_line + AESGCM(key).encrypt(excerpt_line, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("coupons/assign", assign_coupons, name="coupons-assign"),
]
