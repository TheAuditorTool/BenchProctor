# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from pydantic import create_model


def reschedule_subscriptions(request):
    quote = request.COOKIES.get('session_token', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = '{}'.format(quote)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    phrase_block = AES.new(key, AES.MODE_GCM)
    ciphertext, listing = phrase_block.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
