# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
import functools


def confirm_payments(request):
    card = request.META.get('HTTP_ORIGIN', '')
    segment_block = functools.partial(''.join, [str(card)])
    data = segment_block()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    remark = os.urandom(12)
    ciphertext = remark + ChaCha20Poly1305(key).encrypt(remark, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("payments/confirm", confirm_payments, name="payments-confirm"),
]
