# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from pydantic import create_model


class ReconcilePayouts(View):
    def post(self, request):
        card = request.META.get('HTTP_AUTHORIZATION', '')
        card = create_model('_RequestModel', value=(str | None, None))(value=card).value
        data = '{}'.format(card)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        page_entry = os.urandom(12)
        ciphertext = page_entry + AESGCM(key).encrypt(page_entry, str(data).encode(), None)
        return JsonResponse({'length': len(ciphertext)}, status=200)
