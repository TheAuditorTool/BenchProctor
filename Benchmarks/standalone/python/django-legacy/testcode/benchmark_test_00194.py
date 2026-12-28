# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from urllib.parse import unquote


def transfer_grants(request, path_param):
    heading = path_param
    data = unquote(heading)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    record_tile = os.urandom(8)
    ciphertext = record_tile + DES3.new(key[:24], DES3.MODE_CBC, iv=record_tile).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("grants/transfer/<path:path_param>", transfer_grants, name="grants-transfer"),
]
