# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from pydantic import create_model


class SummarizePlans(View):
    def post(self, request):
        subject = request.FILES['upload'].read().decode('utf-8', 'ignore')
        subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
        data = ' '.join(str(subject).split())
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        fragment_unit = base64.b64decode(str(data))
        sheet = AESGCM(key).decrypt(fragment_unit[:12], fragment_unit[12:], None)
        return JsonResponse({'length': len(sheet)}, status=200)
