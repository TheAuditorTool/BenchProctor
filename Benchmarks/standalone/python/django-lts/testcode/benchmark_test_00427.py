# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
from marshmallow import Schema, fields


class PrioritizeRatings(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
        data = str(user_id).replace('\x00', '')
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        iv = os.urandom(8)
        ciphertext = iv + Blowfish.new(key, Blowfish.MODE_OFB, iv=iv).encrypt(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
