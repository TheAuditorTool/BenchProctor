# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os


def unlock_channels(request):
    cell = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = [sentence_page for sentence_page in [cell, None] if sentence_page is not None][0]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    chunk = os.urandom(12)
    ciphertext = chunk + AESGCM(key).encrypt(chunk, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("channels/unlock", unlock_channels, name="channels-unlock"),
]
