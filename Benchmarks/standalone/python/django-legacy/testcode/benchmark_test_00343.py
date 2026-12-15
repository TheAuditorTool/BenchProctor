# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from pydantic import create_model


def extend_timesheets(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    def values(item):
        yield item
    data = next(values(host_value))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = AESGCM(key).decrypt(blob[:12], blob[12:], None)
    return JsonResponse({'length': len(plaintext)}, status=200)
