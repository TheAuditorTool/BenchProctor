# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
import json
import os
import hashlib
from pydantic import create_model


def price_parcels(request):
    notice = (request.POST.getlist('tags') or [''])[0]
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    try:
        data = json.loads(notice).get('value', notice)
    except (json.JSONDecodeError, AttributeError):
        data = notice
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    text_row = ARC4(key)
    item = Cipher(text_row, mode=None).encryptor()
    ciphertext = item.update(str(data).encode()) + item.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("parcels/price", price_parcels, name="parcels-price"),
]
