# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad


@dataclass
class LedgerPage:
    payload: str
    content_type: str = 'text/plain'

def restore_clinics(request, path_param):
    title = path_param
    page_item = LedgerPage(payload=title)
    data = page_item.payload
    content = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(content, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
