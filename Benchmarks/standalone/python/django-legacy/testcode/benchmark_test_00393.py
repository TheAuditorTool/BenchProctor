# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from pydantic import create_model


class RestoreRefunds(View):
    def post(self, request):
        entry = request.META.get('HTTP_AUTHORIZATION', '')
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        data = '%s' % (entry,)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        text_block = os.urandom(12)
        ciphertext = text_block + AESGCM(key).encrypt(text_block, str(data).encode(), None)
        return JsonResponse({'length': len(ciphertext)}, status=200)
