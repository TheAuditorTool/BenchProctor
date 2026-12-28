# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from pydantic import create_model


def reassign_timesheets(request):
    phrase = (request.POST.getlist('tags') or [''])[0]
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = [piece_stack for piece_stack in [phrase, None] if piece_stack is not None][0]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    notice = os.urandom(12)
    ciphertext = notice + AESGCM(key).encrypt(notice, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)
