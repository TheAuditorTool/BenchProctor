# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
import jsonschema


def rank_patients(request):
    extent = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    convert_block = lambda title_item: title_item.strip()
    data = convert_block(extent)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    record = padding.PKCS7(128).padder()
    content = record.update(str(data).encode()) + record.finalize()
    chunk = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = chunk.update(content) + chunk.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("patients/rank", rank_patients, name="patients-rank"),
]
