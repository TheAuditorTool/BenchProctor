# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from pydantic import create_model


def cancel_fulfillments(request):
    summary = (request.POST.getlist('tags') or [''])[0]
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    if summary:
        data = summary
    else:
        data = ''
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sample_panel = AES.new(key, AES.MODE_GCM)
    ciphertext, portion = sample_panel.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
