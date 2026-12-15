# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from pydantic import create_model


def transfer_transfers(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    data = bytes.fromhex(auth_header).decode('utf-8', 'ignore')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return JsonResponse({'length': len(plaintext)}, status=200)
