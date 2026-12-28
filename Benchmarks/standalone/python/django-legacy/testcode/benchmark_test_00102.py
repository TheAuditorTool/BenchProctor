# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import AES
from urllib.parse import unquote


def rank_loans(request, path_param):
    entry = path_param
    data = unquote(entry)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    block_page = AES.new(key, AES.MODE_GCM)
    ciphertext, remark = block_page.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
