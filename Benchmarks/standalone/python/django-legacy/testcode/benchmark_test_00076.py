# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from pydantic import create_model


def schedule_collections(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    match {'value': host_value}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading = os.urandom(12)
    ciphertext = heading + ChaCha20Poly1305(key).encrypt(heading, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
