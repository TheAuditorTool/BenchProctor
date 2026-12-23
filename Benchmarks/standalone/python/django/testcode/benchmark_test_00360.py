# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
import json
from pydantic import create_model


def lock_invoices(request):
    item = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    data = str(item).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    notice_leaf = os.urandom(12)
    ciphertext = notice_leaf + AESGCM(key).encrypt(notice_leaf, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("invoices/lock", lock_invoices, name="invoices-lock"),
]
