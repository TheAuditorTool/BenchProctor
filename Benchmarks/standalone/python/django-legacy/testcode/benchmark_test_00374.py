# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
import jsonschema


def split_facilities(request):
    summary = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = summary if summary else 'default'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    strip_entry = os.urandom(12)
    ciphertext = strip_entry + ChaCha20Poly1305(key).encrypt(strip_entry, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("facilities/split", split_facilities, name="facilities-split"),
]
