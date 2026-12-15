# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from pydantic import create_model


class UpdatePromotions(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
        fields = {'value': referer_value}
        data = fields.get('value', '')
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
