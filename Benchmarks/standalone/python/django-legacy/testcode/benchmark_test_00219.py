# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish


class ConfirmPositions(View):
    def post(self, request, path_param):
        extent = path_param
        data = str(extent).replace('\x00', '')
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        snapshot_block = os.urandom(8)
        ciphertext = snapshot_block + Blowfish.new(key, Blowfish.MODE_OFB, iv=snapshot_block).encrypt(str(data).encode())
        return JsonResponse({'length': len(ciphertext)}, status=200)
