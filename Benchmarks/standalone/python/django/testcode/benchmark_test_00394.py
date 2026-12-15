# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


class SubmitProposals(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
        kind = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(auth_header).strip()
            case _:
                data = str(auth_header)
        _des_key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
        ciphertext = DES.new(_des_key, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
        return JsonResponse({'length': len(ciphertext)}, status=200)
