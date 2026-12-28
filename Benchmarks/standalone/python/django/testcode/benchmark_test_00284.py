# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from urllib.parse import unquote


class PrioritizePortfolios(View):
    def post(self, request, path_param):
        phrase = path_param
        data = unquote(phrase)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
