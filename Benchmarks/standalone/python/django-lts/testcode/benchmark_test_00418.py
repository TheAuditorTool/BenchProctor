# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
import os
import functools
import hashlib


def list_rentals(request):
    passage = request.META.get('HTTP_ORIGIN', '')
    sample_slip = functools.partial(''.join, [str(passage)])
    data = sample_slip()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sheet = ARC4(key)
    remark = Cipher(sheet, mode=None).encryptor()
    ciphertext = remark.update(str(data).encode()) + remark.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("rentals/list", list_rentals, name="rentals-list"),
]
