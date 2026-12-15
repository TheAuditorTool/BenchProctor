# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
import jsonschema


def track_inspections(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    data = ','.join(map(str.strip, str(forwarded_ip).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(16)
    ciphertext = iv + AES.new(key, AES.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 16))
    _tag = HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("inspections/track", track_inspections, name="inspections-track"),
]
