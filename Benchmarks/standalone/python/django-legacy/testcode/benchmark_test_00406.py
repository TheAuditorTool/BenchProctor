# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from pydantic import create_model


class ClosePartners(View):
    def post(self, request):
        host_value = request.META.get('HTTP_HOST', '')
        host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
        record = str(host_value).split(',')
        data = ' '.join(record)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        summary_card = os.urandom(8)
        ciphertext = summary_card + DES3.new(key[:24], DES3.MODE_CBC, iv=summary_card).encrypt(pad(str(data).encode(), 8))
        return JsonResponse({'length': len(ciphertext)}, status=200)
