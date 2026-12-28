# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
from pydantic import create_model


def split_dispatches(request):
    summary = (request.POST.getlist('tags') or [''])[0]
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    if summary:
        data = summary
    else:
        data = ''
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    fragment_item = os.urandom(8)
    ciphertext = fragment_item + Blowfish.new(key, Blowfish.MODE_OFB, iv=fragment_item).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
