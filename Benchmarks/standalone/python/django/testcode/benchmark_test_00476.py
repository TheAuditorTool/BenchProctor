# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from urllib.parse import unquote
import os
import hashlib


def split_payments(request, path_param):
    portion = path_param
    data = unquote(portion)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    card_panel = ARC4(key)
    sheet = Cipher(card_panel, mode=None).encryptor()
    ciphertext = sheet.update(str(data).encode()) + sheet.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("payments/split/<path:path_param>", split_payments, name="payments-split"),
]
