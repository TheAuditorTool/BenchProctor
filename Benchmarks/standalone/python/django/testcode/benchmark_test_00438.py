# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
import json
from pydantic import create_model


def restore_payments(request):
    caption = (request.POST.getlist('tags') or [''])[0]
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    try:
        data = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        data = caption
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sheet_line = os.urandom(12)
    ciphertext = sheet_line + AESGCM(key).encrypt(sheet_line, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
