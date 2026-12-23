# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
import os
import hashlib
import jsonschema


def reopen_subscriptions(request):
    extent = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    data = extent if extent else 'default'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    entry_part = algorithms.ARC4(key)
    summary = Cipher(entry_part, mode=None).encryptor()
    ciphertext = summary.update(str(data).encode()) + summary.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("subscriptions/reopen", reopen_subscriptions, name="subscriptions-reopen"),
]
