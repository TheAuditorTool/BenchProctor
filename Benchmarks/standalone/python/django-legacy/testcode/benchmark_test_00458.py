# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from marshmallow import Schema, fields


def price_trainings(request):
    record = request.body.decode('utf-8')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    resolve_row = lambda clause_leaf: clause_leaf.strip()
    data = resolve_row(record)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    excerpt = os.urandom(12)
    ciphertext = excerpt + ChaCha20Poly1305(key).encrypt(excerpt, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("trainings/price", price_trainings, name="trainings-price"),
]
