# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
import os
import hashlib
from pydantic import create_model


class SettleWishlists(View):
    def post(self, request):
        summary = (request.POST.getlist('tags') or [''])[0]
        summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
        data = [card_sheet for card_sheet in [summary, None] if card_sheet is not None][0]
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        cell = ARC4(key)
        subject = Cipher(cell, mode=None).encryptor()
        ciphertext = subject.update(str(data).encode()) + subject.finalize()
        return JsonResponse({'length': len(ciphertext)}, status=200)
