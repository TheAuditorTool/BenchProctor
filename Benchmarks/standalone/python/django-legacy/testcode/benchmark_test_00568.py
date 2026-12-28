# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
from pydantic import create_model


def summarize_projects(request):
    part_row = request.COOKIES.get('session_token', '')
    part_row = create_model('_RequestModel', value=(str | None, None))(value=part_row).value
    data = '{}'.format(part_row)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cell_unit = os.urandom(8)
    ciphertext = cell_unit + Blowfish.new(key, Blowfish.MODE_OFB, iv=cell_unit).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
