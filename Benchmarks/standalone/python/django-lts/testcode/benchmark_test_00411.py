# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


def tally_vendors(request):
    card = request.FILES['upload'].read().decode('utf-8', 'ignore')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data = str(card).replace('\x00', '')
    item_entry = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(item_entry, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
